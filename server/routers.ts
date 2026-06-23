import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { sdk } from "./_core/sdk";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";
import * as db from "./db";
import { storagePut } from "./storage";
import { nanoid } from "nanoid";
import { generateReportHTML } from "./pdfReport";
import type { PhaseDataBundle, ReportConfig } from "./pdfReport";
import { AI_TOOLS_CONFIG, callAITool, testConnection } from "./aiConnector";
import type { AIToolName } from "./aiConnector";
import { generateChapter, generateQ1Manuscript, getAvailableJournals, generateFiveChapterHTML, generateQ1ManuscriptHTML } from "./reportGenerator";
import type { ProjectPhaseData, ReportGenerationConfig, Q1ManuscriptConfig } from "./reportGenerator";

// Phase enum for validation
const phaseEnum = z.enum([
  "idea_generation",
  "ai_screening",
  "safety_assessment",
  "optimization",
  "substantiation",
  "regulatory_check",
  "launch"
]);

const projectStatusEnum = z.enum([
  "draft",
  "in_progress",
  "on_hold",
  "completed",
  "cancelled"
]);

const productCategoryEnum = z.enum([
  "sleep",
  "skin",
  "weight_loss",
  "energy",
  "immunity",
  "digestion",
  "cognitive",
  "joint_health",
  "heart_health",
  "other"
]);

const documentCategoryEnum = z.enum([
  "research_paper",
  "test_report",
  "certificate",
  "regulatory_doc",
  "formula_doc",
  "marketing_doc",
  "other"
]);

// Project router
const projectRouter = router({
  // Get all projects for current user
  list: protectedProcedure.query(async ({ ctx }) => {
    return db.getProjectsByUser(ctx.user.id);
  }),

  // Get single project with all phases
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.id, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      const phases = await db.getAllPhasesForProject(input.id);
      return { project, phases };
    }),

  // Create new project
  create: protectedProcedure
    .input(z.object({
      name: z.string().min(1).max(255),
      description: z.string().optional(),
      targetLaunchDate: z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const projectId = await db.createProject({
        userId: ctx.user.id,
        name: input.name,
        description: input.description || null,
        targetLaunchDate: input.targetLaunchDate || null,
      });
      
      await db.logActivity({
        projectId,
        userId: ctx.user.id,
        action: "project_created",
        details: `Created project: ${input.name}`,
      });
      
      return { id: projectId };
    }),

  // Update project
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).max(255).optional(),
      description: z.string().optional(),
      status: projectStatusEnum.optional(),
      currentPhase: phaseEnum.optional(),
      targetLaunchDate: z.date().nullable().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const project = await db.getProjectById(id, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      // Check if phase changed for notification
      const phaseChanged = data.currentPhase && data.currentPhase !== project.currentPhase;
      const previousPhase = project.currentPhase;
      
      await db.updateProject(id, ctx.user.id, data);
      
      // Log activity
      if (phaseChanged) {
        await db.logActivity({
          projectId: id,
          userId: ctx.user.id,
          action: "phase_changed",
          phase: data.currentPhase,
          details: `Phase changed from ${previousPhase} to ${data.currentPhase}`,
        });
        
        // Notify owner on important phase changes
        if (data.currentPhase === "launch") {
          await notifyOwner({
            title: `🚀 Project Ready for Launch: ${project.name}`,
            content: `The project "${project.name}" has reached the Launch phase and is ready for market release.`,
          });
        }
      }
      
      return { success: true };
    }),

  // Delete project
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteProject(input.id, ctx.user.id);
      return { success: true };
    }),

  // Get dashboard stats
  stats: protectedProcedure.query(async ({ ctx }) => {
    return db.getDashboardStats(ctx.user.id);
  }),

  // Get activity log
  activities: protectedProcedure
    .input(z.object({ projectId: z.number(), limit: z.number().optional() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getProjectActivities(input.projectId, input.limit);
    }),
});

// Phase 1: Idea Generation router
const ideaGenerationRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getIdeaGenerationPhase(input.projectId);
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      productCategory: productCategoryEnum.optional(),
      targetAudience: z.string().optional(),
      problemStatement: z.string().optional(),
      desiredOutcome: z.string().optional(),
      marketResearch: z.string().optional(),
      competitorAnalysis: z.string().optional(),
      initialBudget: z.string().optional(),
      notes: z.string().optional(),
      isCompleted: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateIdeaGenerationPhase(projectId, updateData);
      
      await db.logActivity({
        projectId,
        userId: ctx.user.id,
        action: "phase_updated",
        phase: "idea_generation",
        details: "Updated Idea Generation phase",
      });
      
      return { success: true };
    }),
});

// Phase 2: AI Screening router
const aiScreeningRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getAiScreeningPhase(input.projectId);
    }),

  // Run AI Virtual Screening
  runVirtualScreening: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      targetCondition: z.string(),
      preferredCompoundTypes: z.array(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      // Get idea phase for context
      const ideaPhase = await db.getIdeaGenerationPhase(input.projectId);

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior pharmaceutical scientist specializing in nutraceutical R&D with expertise in computational pharmacology, network pharmacology, and AI-driven drug discovery. You follow industrial-grade research methodology using established databases (PubChem, TCMSP, BATMAN-TCM, DrugBank) and computational tools (SwissTargetPrediction, AlphaFold). Your analysis must include:
- Evidence levels (In Silico Level 1-4)
- Specific database references (PubChem CID, UniProt IDs)
- Quantitative metrics (binding affinity thresholds, ADMET pass rates)
- Industrial standards compliance
Provide results in JSON format with research-grade detail.`
          },
          {
            role: "user",
            content: `Perform industrial-grade virtual screening for a supplement targeting: ${input.targetCondition}
            
Product Category: ${ideaPhase?.productCategory || "general health"}
Target Audience: ${ideaPhase?.targetAudience || "adults"}
Desired Outcome: ${ideaPhase?.desiredOutcome || "improve health"}
Preferred Compound Types: ${input.preferredCompoundTypes?.join(", ") || "natural compounds, herbs, vitamins, minerals"}

Follow this In Silico Level 1-2 methodology:
1. NLP-based Literature Mining: Identify top 5-10 candidate compounds from PubChem/TCMSP/BATMAN-TCM databases with their PubChem CIDs
2. Target Prediction: For each compound, predict target proteins using SwissTargetPrediction methodology (provide UniProt IDs)
3. Mechanism of Action: Detail molecular mechanisms with specific pathway references (KEGG pathway IDs)
4. Efficacy Scoring: Score 1-100 based on binding affinity prediction (<-7.0 kcal/mol = strong), target coverage, and literature support
5. Safety Pre-screening: Flag any known toxicity concerns from ProTox-3.0/pkCSM databases
6. Synergistic Combinations: Identify multi-target synergies using network pharmacology principles
7. Evidence Classification: Classify each finding as In Silico Level 1 (docking) or Level 2 (network pharmacology)

For each compound include: common name, scientific name, PubChem CID (if known), source organism, traditional use evidence, and modern research citations.`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "virtual_screening_results",
            strict: true,
            schema: {
              type: "object",
              properties: {
                compounds: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      name: { type: "string" },
                      type: { type: "string" },
                      mechanism: { type: "string" },
                      targetProteins: { type: "array", items: { type: "string" } },
                      efficacyScore: { type: "number" },
                      safetyNotes: { type: "string" },
                      dosageRange: { type: "string" },
                      sources: { type: "array", items: { type: "string" } }
                    },
                    required: ["name", "type", "mechanism", "targetProteins", "efficacyScore", "safetyNotes", "dosageRange", "sources"],
                    additionalProperties: false
                  }
                },
                synergisticCombinations: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compounds: { type: "array", items: { type: "string" } },
                      synergisticEffect: { type: "string" },
                      combinedEfficacy: { type: "number" }
                    },
                    required: ["compounds", "synergisticEffect", "combinedEfficacy"],
                    additionalProperties: false
                  }
                },
                summary: { type: "string" },
                recommendations: { type: "array", items: { type: "string" } }
              },
              required: ["compounds", "synergisticCombinations", "summary", "recommendations"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateAiScreeningPhase(input.projectId, {
        virtualScreeningResults: results,
        selectedCompounds: results.compounds,
        aiAnalysisSummary: results.summary,
        recommendedCompounds: results.compounds.slice(0, 5),
      });

      await db.logActivity({
        projectId: input.projectId,
        userId: ctx.user.id,
        action: "ai_screening_completed",
        phase: "ai_screening",
        details: `Virtual screening completed with ${results.compounds?.length || 0} compounds identified`,
      });

      return results;
    }),

  // Run Molecular Docking Analysis
  runMolecularDocking: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      selectedCompounds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      // Get compounds from Virtual Screening if not provided
      let compounds = input.selectedCompounds;
      if (!compounds || compounds.length === 0) {
        const screeningPhase = await db.getAiScreeningPhase(input.projectId);
        if (screeningPhase?.selectedCompounds && Array.isArray(screeningPhase.selectedCompounds)) {
          compounds = (screeningPhase.selectedCompounds as any[]).map((c: any) => 
            typeof c === 'string' ? c : c.name || c.compound || JSON.stringify(c)
          );
        }
      }

      if (!compounds || compounds.length === 0) {
        throw new TRPCError({ 
          code: "BAD_REQUEST", 
          message: "กรุณารัน Virtual Screening ก่อนเพื่อคัดกรองสาร" 
        });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior computational chemist specializing in molecular docking and structure-based drug design. You use AutoDock Vina methodology with AlphaFold-predicted protein structures. Your analysis follows industrial standards:
- Binding affinity threshold: < -7.0 kcal/mol = strong binding
- Report specific interaction types (H-bonds, pi-pi stacking, hydrophobic contacts)
- Include PDB IDs for target proteins and binding site residues
- Compare with known reference compounds and their Ki/IC50 values
- Evidence Level: In Silico Level 1
Provide results in JSON format with research-grade detail.`
          },
          {
            role: "user",
            content: `Perform industrial-grade molecular docking analysis (AutoDock Vina methodology) for these compounds: ${compounds.join(", ")}

For each compound-target pair, analyze:
1. Binding Affinity: Report in kcal/mol (threshold: < -7.0 = strong, -5.0 to -7.0 = moderate, > -5.0 = weak)
2. Binding Site Analysis: Identify key residues, H-bond distances (Å), hydrophobic contacts, pi-pi stacking
3. Protein Target: Include PDB ID, UniProt ID, and AlphaFold confidence score (pLDDT)
4. Predicted Bioactivity: IC50/Ki estimation based on binding affinity correlation
5. Reference Comparison: Compare with known active compounds for the same target
6. Drug-likeness: Lipinski's Rule of Five compliance for each compound
7. Selectivity Analysis: Off-target binding risk assessment`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "molecular_docking_results",
            strict: true,
            schema: {
              type: "object",
              properties: {
                dockingResults: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      targetProtein: { type: "string" },
                      bindingAffinity: { type: "number" },
                      bindingInteractions: { type: "array", items: { type: "string" } },
                      predictedBioactivity: { type: "string" },
                      confidence: { type: "number" }
                    },
                    required: ["compound", "targetProtein", "bindingAffinity", "bindingInteractions", "predictedBioactivity", "confidence"],
                    additionalProperties: false
                  }
                },
                topPerformers: { type: "array", items: { type: "string" } },
                analysis: { type: "string" }
              },
              required: ["dockingResults", "topPerformers", "analysis"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateAiScreeningPhase(input.projectId, {
        molecularDockingResults: results.dockingResults,
        bindingAffinityScores: results.dockingResults?.map((r: any) => ({
          compound: r.compound,
          score: r.bindingAffinity
        })),
      });

      return results;
    }),

  // Run Network Pharmacology Analysis
  runNetworkPharmacology: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior systems pharmacologist specializing in network pharmacology and multi-omics integration. You use STRING database for PPI networks, Cytoscape for visualization, and DAVID/ShinyGO for GO/KEGG enrichment analysis. Your methodology follows:
- PPI Network: STRING confidence score > 0.7 (high confidence)
- Hub Gene Identification: Degree centrality, betweenness centrality, closeness centrality
- GO Enrichment: Biological Process, Molecular Function, Cellular Component (FDR < 0.05)
- KEGG Pathway: Top enriched pathways with p-value < 0.01
- Drug-Component-Target-Disease Network construction
- Evidence Level: In Silico Level 2
Provide results in JSON format with research-grade detail.`
          },
          {
            role: "user",
            content: `Perform industrial-grade network pharmacology analysis (STRING + Cytoscape methodology) for these compounds: ${input.compounds.join(", ")}

Follow this systematic workflow:
1. Target Collection: Collect all known targets for each compound from SwissTargetPrediction/TCMSP/BATMAN-TCM
2. Disease Target Mapping: Map disease-related targets from DisGeNET/OMIM/GeneCards
3. PPI Network Construction: Build STRING network (confidence > 0.7), report node count, edge count, average degree
4. Hub Gene Identification: Identify top 10 hub genes using degree/betweenness/closeness centrality (CytoHubba methodology)
5. GO Enrichment Analysis: Top 10 Biological Processes, Molecular Functions, Cellular Components (ShinyGO/DAVID, FDR < 0.05)
6. KEGG Pathway Enrichment: Top 15 enriched pathways with gene count and p-values
7. Synergistic Analysis: Multi-target synergy scoring for compound combinations
8. Optimal Formula Ratios: Based on target coverage and pathway modulation analysis`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "network_pharmacology_results",
            strict: true,
            schema: {
              type: "object",
              properties: {
                networkAnalysis: {
                  type: "object",
                  properties: {
                    nodes: { type: "number" },
                    edges: { type: "number" },
                    keyTargets: { type: "array", items: { type: "string" } },
                    keyPathways: { type: "array", items: { type: "string" } }
                  },
                  required: ["nodes", "edges", "keyTargets", "keyPathways"],
                  additionalProperties: false
                },
                synergisticEffects: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      combination: { type: "array", items: { type: "string" } },
                      effect: { type: "string" },
                      mechanism: { type: "string" },
                      synergisticScore: { type: "number" }
                    },
                    required: ["combination", "effect", "mechanism", "synergisticScore"],
                    additionalProperties: false
                  }
                },
                optimalFormula: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      ratio: { type: "number" },
                      role: { type: "string" }
                    },
                    required: ["compound", "ratio", "role"],
                    additionalProperties: false
                  }
                },
                summary: { type: "string" }
              },
              required: ["networkAnalysis", "synergisticEffects", "optimalFormula", "summary"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateAiScreeningPhase(input.projectId, {
        networkPharmacologyResults: results.networkAnalysis,
        synergisticEffects: results.synergisticEffects,
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      aiAnalysisSummary: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateAiScreeningPhase(projectId, updateData);
      return { success: true };
    }),
});

// Phase 3: Safety Assessment router
const safetyAssessmentRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getSafetyAssessmentPhase(input.projectId);
    }),

  // Run QSAR Analysis
  runQSARAnalysis: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior toxicologist specializing in computational QSAR modeling and in silico safety assessment. You use ProTox-3.0 for toxicity prediction, pkCSM for pharmacokinetic safety, and ADMETsar for ML-based ADMET profiling. Your analysis follows industrial safety standards:
- LD50 Classification: Class I (<5 mg/kg) to Class VI (>5000 mg/kg) per GHS
- AMES Toxicity: Mutagenicity prediction (positive/negative)
- hERG Inhibition: Cardiotoxicity risk (IC50 threshold)
- Hepatotoxicity: DILI risk assessment
- Lipinski's Rule of Five: Drug-likeness filter
- Evidence Level: In Silico Level 1
Provide results in JSON format with research-grade detail.`
          },
          {
            role: "user",
            content: `Perform industrial-grade QSAR toxicity analysis (ProTox-3.0 + pkCSM + ADMETsar methodology) for these compounds: ${input.compounds.join(", ")}

For each compound, analyze using these specific endpoints:
1. Acute Toxicity: LD50 (mg/kg) with GHS classification (Class I-VI), oral/dermal/inhalation routes
2. Chronic Toxicity: LOAEL/NOAEL predictions, organ-specific toxicity (liver, kidney, heart)
3. Mutagenicity: AMES test prediction (ProTox-3.0), chromosomal aberration risk
4. Carcinogenicity: Carcinogenicity prediction with confidence score
5. Organ Toxicity: Hepatotoxicity (DILI risk), nephrotoxicity, neurotoxicity, cardiotoxicity (hERG IC50)
6. Immunotoxicity: Skin sensitization, respiratory sensitization
7. Reproductive Toxicity: Developmental toxicity prediction
8. Safety Margin: Therapeutic index estimation (LD50/ED50)
9. Risk Classification: Overall risk level (Low/Medium/High) with justification
10. Lipinski Compliance: MW, LogP, HBD, HBA violations`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "qsar_results",
            strict: true,
            schema: {
              type: "object",
              properties: {
                compoundAnalysis: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      acuteToxicity: { type: "string" },
                      chronicToxicity: { type: "string" },
                      ld50Estimate: { type: "string" },
                      mutagenicity: { type: "string" },
                      carcinogenicity: { type: "string" },
                      organToxicity: { type: "array", items: { type: "string" } },
                      safetyMargin: { type: "number" },
                      riskClass: { type: "string" }
                    },
                    required: ["compound", "acuteToxicity", "chronicToxicity", "ld50Estimate", "mutagenicity", "carcinogenicity", "organToxicity", "safetyMargin", "riskClass"],
                    additionalProperties: false
                  }
                },
                overallAssessment: { type: "string" },
                safeCompounds: { type: "array", items: { type: "string" } },
                cautionCompounds: { type: "array", items: { type: "string" } }
              },
              required: ["compoundAnalysis", "overallAssessment", "safeCompounds", "cautionCompounds"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateSafetyAssessmentPhase(input.projectId, {
        qsarResults: results.compoundAnalysis,
        toxicityPredictions: results.compoundAnalysis,
      });

      return results;
    }),

  // Run ADMET Prediction
  runADMETPrediction: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior pharmacokineticist specializing in ADMET prediction using SwissADME, pkCSM, and ADMETsar platforms. Your analysis follows industrial pharmaceutical standards:
- Absorption: Caco-2 permeability (>8 = high), HIA% (>80% = well absorbed), Pgp substrate prediction
- Distribution: VDss (L/kg), BBB permeability (logBB), PPB%, Fraction unbound
- Metabolism: CYP1A2/2C9/2C19/2D6/3A4 substrate/inhibitor prediction
- Excretion: Total clearance (mL/min/kg), Renal OCT2 substrate
- Toxicity: hERG II inhibitor, AMES, Max tolerated dose, Hepatotoxicity
- Bioavailability Radar: Lipophilicity, Size, Polarity, Solubility, Flexibility, Saturation
- Evidence Level: In Silico Level 1
Provide results in JSON format with quantitative metrics.`
          },
          {
            role: "user",
            content: `Perform industrial-grade ADMET prediction (SwissADME + pkCSM + ADMETsar methodology) for these compounds: ${input.compounds.join(", ")}

For each compound, provide comprehensive ADMET profiling:
1. Absorption:
   - Oral Bioavailability (F%, Veber/Egan rules)
   - Human Intestinal Absorption (HIA%)
   - Caco-2 Permeability (log Papp, cm/s)
   - P-glycoprotein substrate/inhibitor
   - Water Solubility (log S)
2. Distribution:
   - Volume of Distribution (VDss, L/kg)
   - Plasma Protein Binding (%)
   - BBB Permeability (logBB)
   - CNS Permeability (logPS)
   - Fraction Unbound in Plasma
3. Metabolism:
   - CYP450 Substrate: CYP1A2, 2C9, 2C19, 2D6, 3A4
   - CYP450 Inhibitor: CYP1A2, 2C9, 2C19, 2D6, 3A4
   - Metabolic Stability (T1/2 in liver microsomes)
4. Excretion:
   - Total Clearance (mL/min/kg)
   - Renal OCT2 Substrate
   - Half-life Estimation
5. Toxicity:
   - hERG I/II Inhibition (cardiotoxicity)
   - AMES Toxicity (mutagenicity)
   - Max Tolerated Dose (human, log mg/kg/day)
   - Hepatotoxicity (DILI risk)
   - Skin Sensitization
6. Bioavailability Score: Overall drugability assessment (0-1)`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "admet_results",
            strict: true,
            schema: {
              type: "object",
              properties: {
                admetProfiles: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      absorption: {
                        type: "object",
                        properties: {
                          oralBioavailability: { type: "string" },
                          intestinalAbsorption: { type: "string" },
                          caco2Permeability: { type: "string" }
                        },
                        required: ["oralBioavailability", "intestinalAbsorption", "caco2Permeability"],
                        additionalProperties: false
                      },
                      distribution: {
                        type: "object",
                        properties: {
                          plasmaProteinBinding: { type: "string" },
                          bbbPenetration: { type: "string" },
                          volumeOfDistribution: { type: "string" }
                        },
                        required: ["plasmaProteinBinding", "bbbPenetration", "volumeOfDistribution"],
                        additionalProperties: false
                      },
                      metabolism: {
                        type: "object",
                        properties: {
                          cyp450Interactions: { type: "array", items: { type: "string" } },
                          metabolicStability: { type: "string" }
                        },
                        required: ["cyp450Interactions", "metabolicStability"],
                        additionalProperties: false
                      },
                      excretion: {
                        type: "object",
                        properties: {
                          halfLife: { type: "string" },
                          clearanceRoute: { type: "string" }
                        },
                        required: ["halfLife", "clearanceRoute"],
                        additionalProperties: false
                      },
                      toxicity: {
                        type: "object",
                        properties: {
                          hergInhibition: { type: "string" },
                          hepatotoxicity: { type: "string" },
                          nephrotoxicity: { type: "string" }
                        },
                        required: ["hergInhibition", "hepatotoxicity", "nephrotoxicity"],
                        additionalProperties: false
                      },
                      overallScore: { type: "number" }
                    },
                    required: ["compound", "absorption", "distribution", "metabolism", "excretion", "toxicity", "overallScore"],
                    additionalProperties: false
                  }
                },
                summary: { type: "string" },
                recommendations: { type: "array", items: { type: "string" } }
              },
              required: ["admetProfiles", "summary", "recommendations"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      // Extract individual ADMET components
      const firstProfile = results.admetProfiles?.[0];
      await db.updateSafetyAssessmentPhase(input.projectId, {
        absorptionData: results.admetProfiles?.map((p: any) => p.absorption),
        distributionData: results.admetProfiles?.map((p: any) => p.distribution),
        metabolismData: results.admetProfiles?.map((p: any) => p.metabolism),
        excretionData: results.admetProfiles?.map((p: any) => p.excretion),
        toxicityData: results.admetProfiles?.map((p: any) => p.toxicity),
        overallSafetyScore: Math.round(results.admetProfiles?.reduce((acc: number, p: any) => acc + p.overallScore, 0) / results.admetProfiles?.length || 0),
        safetyRecommendations: results.recommendations?.join("\n"),
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      riskAssessment: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateSafetyAssessmentPhase(projectId, updateData);
      return { success: true };
    }),
});

// Phase 4: Optimization router
const optimizationRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getOptimizationPhase(input.projectId);
    }),

  // Run Bioavailability Optimization
  runBioavailabilityOptimization: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      formula: z.array(z.object({
        compound: z.string(),
        amount: z.string(),
      })),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior formulation scientist specializing in nutraceutical bioavailability optimization and advanced delivery systems. Your expertise covers:
- Nano-delivery systems (liposomal, nanoparticle, nanoemulsion, solid lipid nanoparticles)
- Bioavailability enhancement technologies (phytosome, cyclodextrin inclusion, self-emulsifying drug delivery)
- Pharmacokinetic modeling for oral supplements
- Compound-compound interaction prediction from SwissADME/pkCSM data
- Industrial formulation standards (GMP compliance, stability testing ICH Q1A)
- Evidence Level: In Silico Level 1-2
Provide results in JSON format with quantitative bioavailability metrics.`
          },
          {
            role: "user",
            content: `Perform industrial-grade bioavailability optimization for this formula:
${input.formula.map(f => `- ${f.compound}: ${f.amount}`).join("\n")}

Follow this systematic optimization workflow:
1. Current Bioavailability Assessment:
   - Estimate current oral bioavailability (F%) for each compound
   - Identify rate-limiting factors (solubility, permeability, first-pass metabolism)
   - SwissADME bioavailability radar analysis
2. Enhancement Strategy Selection:
   - Nano-delivery: Liposomal, SNEDDS, Phytosome, Cyclodextrin, SLN
   - Physical modifications: Micronization, amorphous solid dispersion
   - Chemical modifications: Salt forms, co-crystals, prodrugs
   - Predicted fold-improvement for each strategy
3. Compound-Compound Interactions:
   - Absorption interference analysis (e.g., calcium vs iron)
   - Synergistic absorption enhancement (e.g., piperine + curcumin)
   - CYP450 interaction risk between compounds
4. Optimal Delivery System Design:
   - Recommended dosage form (capsule, tablet, liquid, powder)
   - Excipient selection for stability and absorption
   - Coating/encapsulation technology
5. Timing & Food Interaction Protocol:
   - Optimal administration time (morning/evening, with/without food)
   - Food-drug interactions affecting absorption
   - Splitting strategy for competing compounds
6. Stability Prediction:
   - Shelf-life estimation under ICH conditions (25°C/60%RH, 40°C/75%RH)
   - Degradation pathway prediction`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "bioavailability_optimization",
            strict: true,
            schema: {
              type: "object",
              properties: {
                currentBioavailability: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      currentBioavailability: { type: "number" },
                      optimizedBioavailability: { type: "number" },
                      enhancementStrategy: { type: "string" }
                    },
                    required: ["compound", "currentBioavailability", "optimizedBioavailability", "enhancementStrategy"],
                    additionalProperties: false
                  }
                },
                deliveryRecommendations: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      method: { type: "string" },
                      benefits: { type: "array", items: { type: "string" } },
                      considerations: { type: "array", items: { type: "string" } }
                    },
                    required: ["method", "benefits", "considerations"],
                    additionalProperties: false
                  }
                },
                timingRecommendations: { type: "string" },
                foodInteractions: { type: "string" },
                overallScore: { type: "number" },
                optimizedFormula: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      optimizedAmount: { type: "string" },
                      form: { type: "string" }
                    },
                    required: ["compound", "optimizedAmount", "form"],
                    additionalProperties: false
                  }
                }
              },
              required: ["currentBioavailability", "deliveryRecommendations", "timingRecommendations", "foodInteractions", "overallScore", "optimizedFormula"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateOptimizationPhase(input.projectId, {
        bioavailabilityScore: results.overallScore,
        absorptionOptimization: results.currentBioavailability,
        formulationSuggestions: results.deliveryRecommendations,
        finalFormula: results.optimizedFormula,
      });

      return results;
    }),

  // Check Formula Compatibility
  checkCompatibility: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior pharmaceutical compatibility specialist with expertise in drug-nutrient interactions, excipient compatibility, and formulation stability. You reference PubChem interaction data, DrugBank, and published compatibility studies. Your analysis follows ICH Q1A stability guidelines and GMP manufacturing standards. Evidence Level: In Silico Level 1-2. Provide results in JSON format.`
          },
          {
            role: "user",
            content: `Perform industrial-grade compatibility analysis for these compounds: ${input.compounds.join(", ")}

Analyze each pair systematically:
1. Chemical Compatibility: pH-dependent stability, oxidation/reduction reactions, chelation
2. Physical Compatibility: Hygroscopicity, polymorphism, particle size effects
3. Absorption Interactions: Competitive absorption (e.g., Ca2+ vs Fe2+, Zn2+ vs Cu2+), synergistic absorption
4. Metabolic Interactions: CYP450 induction/inhibition between compounds
5. Pharmacodynamic Interactions: Additive, synergistic, or antagonistic effects
6. Contraindications: Known adverse combinations from clinical literature
7. Stability Matrix: Predicted stability of each pair under storage conditions
8. Optimal Combination Strategy: Timing separation, formulation separation, or safe co-administration`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "compatibility_check",
            strict: true,
            schema: {
              type: "object",
              properties: {
                compatibilityMatrix: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound1: { type: "string" },
                      compound2: { type: "string" },
                      compatibility: { type: "string" },
                      interaction: { type: "string" },
                      recommendation: { type: "string" }
                    },
                    required: ["compound1", "compound2", "compatibility", "interaction", "recommendation"],
                    additionalProperties: false
                  }
                },
                warnings: { type: "array", items: { type: "string" } },
                safeCombinable: { type: "boolean" },
                suggestions: { type: "array", items: { type: "string" } }
              },
              required: ["compatibilityMatrix", "warnings", "safeCombinable", "suggestions"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateOptimizationPhase(input.projectId, {
        compatibilityMatrix: results.compatibilityMatrix,
        interactionWarnings: results.warnings,
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      dosageRecommendations: z.string().optional(),
      deliveryMethod: z.string().optional(),
      optimizationNotes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateOptimizationPhase(projectId, updateData);
      return { success: true };
    }),
});

// Phase 5: Substantiation router
const substantiationRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getSubstantiationPhase(input.projectId);
    }),

  // Run Literature Search
  runLiteratureSearch: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
      healthClaims: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior evidence-based medicine researcher specializing in systematic literature reviews for nutraceutical claims substantiation. You follow PRISMA 2020 guidelines, use the GRADE system for evidence quality assessment, and reference databases including PubMed, Cochrane Library, and Scopus. Your methodology:
- Study Selection: RCTs > Cohort > Case-Control > Cross-sectional > Case Reports
- Quality Assessment: Cochrane Risk of Bias tool (RoB 2.0) for RCTs, Newcastle-Ottawa Scale for observational studies
- Evidence Grading: GRADE system (High/Moderate/Low/Very Low)
- Effect Size: Report with 95% CI, p-values, NNT where applicable
- Evidence Level: In Silico Level 3-4
Provide results in JSON format with full citation details.`
          },
          {
            role: "user",
            content: `Perform industrial-grade systematic literature review (PRISMA methodology) for:
Compounds: ${input.compounds.join(", ")}
Health Claims: ${input.healthClaims.join(", ")}

Follow this systematic review protocol:
1. Search Strategy: Define PICO criteria, search PubMed/Cochrane/Scopus with Boolean operators
2. Study Identification: Identify key RCTs, meta-analyses, and systematic reviews (prioritize last 10 years)
3. For each study provide:
   - Full citation (Authors, Year, Journal, DOI)
   - Study design (RCT, meta-analysis, cohort, etc.)
   - Sample size and population characteristics
   - Intervention details (compound, dose, duration)
   - Primary outcomes with effect sizes (95% CI, p-value)
   - Quality score (Cochrane RoB or Newcastle-Ottawa)
4. Effective Dosage Synthesis:
   - Minimum effective dose from clinical evidence
   - Optimal therapeutic dose range
   - Maximum safe dose (UL from regulatory bodies)
   - Dose-response relationship if available
5. Evidence Grading (GRADE System):
   - Rate each claim as High/Moderate/Low/Very Low
   - Identify factors affecting quality (bias, inconsistency, indirectness, imprecision)
6. Evidence Gaps:
   - Missing study types needed for stronger evidence
   - Populations not yet studied
   - Outcomes lacking sufficient data
7. Meta-analysis Summary: Pooled effect estimates where multiple studies exist`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "literature_search",
            strict: true,
            schema: {
              type: "object",
              properties: {
                studies: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      authors: { type: "string" },
                      year: { type: "number" },
                      journal: { type: "string" },
                      studyType: { type: "string" },
                      sampleSize: { type: "number" },
                      findings: { type: "string" },
                      qualityScore: { type: "number" }
                    },
                    required: ["title", "authors", "year", "journal", "studyType", "sampleSize", "findings", "qualityScore"],
                    additionalProperties: false
                  }
                },
                effectiveDoses: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      minEffectiveDose: { type: "string" },
                      optimalDose: { type: "string" },
                      maxSafeDose: { type: "string" },
                      evidenceLevel: { type: "string" }
                    },
                    required: ["compound", "minEffectiveDose", "optimalDose", "maxSafeDose", "evidenceLevel"],
                    additionalProperties: false
                  }
                },
                claimEvidence: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      claim: { type: "string" },
                      evidenceStrength: { type: "string" },
                      supportingStudies: { type: "number" },
                      recommendation: { type: "string" }
                    },
                    required: ["claim", "evidenceStrength", "supportingStudies", "recommendation"],
                    additionalProperties: false
                  }
                },
                evidenceGaps: { type: "array", items: { type: "string" } },
                summary: { type: "string" }
              },
              required: ["studies", "effectiveDoses", "claimEvidence", "evidenceGaps", "summary"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateSubstantiationPhase(input.projectId, {
        approachType: "literature_based",
        literatureReferences: results.studies,
        effectiveDoseFindings: results.effectiveDoses,
        clinicalEvidenceSummary: results.summary,
        claimsSupported: results.claimEvidence,
      });

      return results;
    }),

  // Run Digital Twin Simulation
  runDigitalTwinSimulation: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      formula: z.array(z.object({
        compound: z.string(),
        dose: z.string(),
      })),
      populationProfile: z.object({
        ageRange: z.string(),
        gender: z.string(),
        healthConditions: z.array(z.string()).optional(),
      }),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior computational biologist specializing in Digital Twin technology and in silico clinical trials for nutraceuticals. Your methodology integrates:
- Virtual Patient Generation: Based on genomics, biomarkers, lifestyle data, and population demographics
- Physiologically-Based Pharmacokinetic (PBPK) Modeling: Simcyp/GastroPlus methodology
- Monte Carlo Simulation: 10,000+ virtual patients for statistical power
- Synthetic Control Arms: Virtual placebo groups from historical data
- Bayesian Adaptive Design: Dynamic dose optimization
- Population PK/PD Modeling: NONMEM methodology
- Evidence Level: In Silico Level 3
Provide results in JSON format with statistical rigor (95% CI, p-values, effect sizes).`
          },
          {
            role: "user",
            content: `Run industrial-grade Digital Twin simulation (PBPK + Monte Carlo methodology):
Formula: ${input.formula.map(f => `${f.compound}: ${f.dose}`).join(", ")}
Population: ${input.populationProfile.ageRange}, ${input.populationProfile.gender}
Health Conditions: ${input.populationProfile.healthConditions?.join(", ") || "None specified"}

Simulation Protocol:
1. Virtual Population Generation (N=10,000):
   - Demographic distribution (age, weight, BMI, organ function)
   - Genetic polymorphism distribution (CYP450 variants)
   - Comorbidity prevalence
2. PBPK Simulation:
   - Absorption kinetics (Tmax, Cmax, AUC)
   - Steady-state concentration prediction
   - Tissue distribution modeling
3. Efficacy Prediction:
   - Primary endpoint response rate with 95% CI
   - Time to therapeutic effect (days/weeks)
   - Dose-response curve
   - Number Needed to Treat (NNT)
4. Safety Simulation:
   - Adverse event incidence rates with severity grading
   - Drug-drug interaction risk in polypharmacy patients
   - Special population safety (elderly, renal/hepatic impairment)
5. Response Heterogeneity:
   - Responder/non-responder classification
   - Predictive biomarkers for response
   - Subgroup analysis by demographics
6. Optimal Dosing Protocol:
   - Loading dose vs maintenance dose
   - Dose adjustment for special populations
   - Administration schedule optimization`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "digital_twin_simulation",
            strict: true,
            schema: {
              type: "object",
              properties: {
                simulationResults: {
                  type: "object",
                  properties: {
                    virtualPatients: { type: "number" },
                    responderRate: { type: "number" },
                    averageEfficacy: { type: "number" },
                    timeToEffect: { type: "string" },
                    confidenceInterval: { type: "string" }
                  },
                  required: ["virtualPatients", "responderRate", "averageEfficacy", "timeToEffect", "confidenceInterval"],
                  additionalProperties: false
                },
                responseDistribution: {
                  type: "object",
                  properties: {
                    highResponders: { type: "number" },
                    moderateResponders: { type: "number" },
                    lowResponders: { type: "number" },
                    nonResponders: { type: "number" }
                  },
                  required: ["highResponders", "moderateResponders", "lowResponders", "nonResponders"],
                  additionalProperties: false
                },
                adverseEvents: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      event: { type: "string" },
                      incidence: { type: "number" },
                      severity: { type: "string" }
                    },
                    required: ["event", "incidence", "severity"],
                    additionalProperties: false
                  }
                },
                dosingRecommendation: { type: "string" },
                summary: { type: "string" }
              },
              required: ["simulationResults", "responseDistribution", "adverseEvents", "dosingRecommendation", "summary"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateSubstantiationPhase(input.projectId, {
        approachType: "digital_twins",
        digitalTwinResults: results.simulationResults,
        virtualPatientOutcomes: results.responseDistribution,
        efficacyPredictions: results,
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      approachType: z.enum(["literature_based", "digital_twins", "both"]).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateSubstantiationPhase(projectId, updateData);
      return { success: true };
    }),
});

// Phase 6: Regulatory Check router
const regulatoryCheckRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getRegulatoryCheckPhase(input.projectId);
    }),

  // Run Regulatory Analysis
  runRegulatoryAnalysis: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      compounds: z.array(z.string()),
      targetMarkets: z.array(z.string()),
      intendedClaims: z.array(z.string()),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior regulatory affairs specialist with expertise in multi-jurisdiction supplement regulations. Your knowledge covers:
- Thai FDA (อย.): พ.ร.บ. อาหาร พ.ศ. 2522, ประกาศกระทรวงสาธารณสุข เรื่อง ผลิตภัณฑ์เสริมอาหาร
- US FDA: DSHEA 1994, 21 CFR Part 101 (labeling), GRAS notification (21 CFR 170.36)
- EFSA: Regulation (EC) No 1924/2006 (nutrition/health claims), Novel Food Regulation (EU) 2015/2283
- Codex Alimentarius: CAC/GL 23-1997 (health claims guidelines)
- ASEAN Harmonization: ASEAN Guidelines on Claims for Dietary Supplements
- Health Claims Types: Structure/Function claims vs Disease claims vs Nutrient Content claims
- Evidence Level: Regulatory
Provide results in JSON format with specific regulation references.`
          },
          {
            role: "user",
            content: `Perform industrial-grade multi-jurisdiction regulatory analysis:
Compounds: ${input.compounds.join(", ")}
Target Markets: ${input.targetMarkets.join(", ")}
Intended Claims: ${input.intendedClaims.join(", ")}

For each jurisdiction, analyze:
1. Compound Classification:
   - Existing ingredient vs Novel Food/New Dietary Ingredient
   - GRAS status (US), Positive List (EU), อย. approved list (Thailand)
   - Maximum permitted levels per jurisdiction
2. Registration Requirements:
   - Required documents (CoA, stability data, safety dossier)
   - Registration fees and timeline
   - GMP certification requirements (ISO 22000, HACCP)
3. Claims Analysis:
   - Structure/Function claims: Allowed wording per jurisdiction
   - Health claims: Required evidence level (EFSA Article 13/14, FDA qualified health claims)
   - Disease claims: Prohibited language identification
   - Suggested compliant claim wording for each market
4. Labeling Requirements:
   - Mandatory label elements per jurisdiction
   - Warning statements required
   - Allergen declarations
5. Post-Market Requirements:
   - Adverse event reporting obligations
   - Periodic safety update reports
   - Quality control testing frequency
6. Risk Assessment:
   - Regulatory risk areas (novel ingredients, high doses, disease-adjacent claims)
   - Mitigation strategies
   - Timeline to market for each jurisdiction`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "regulatory_analysis",
            strict: true,
            schema: {
              type: "object",
              properties: {
                compoundClassification: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      compound: { type: "string" },
                      classification: { type: "string" },
                      novelFoodStatus: { type: "boolean" },
                      existingApprovals: { type: "array", items: { type: "string" } }
                    },
                    required: ["compound", "classification", "novelFoodStatus", "existingApprovals"],
                    additionalProperties: false
                  }
                },
                marketRequirements: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      market: { type: "string" },
                      regulatoryBody: { type: "string" },
                      requiredDocuments: { type: "array", items: { type: "string" } },
                      approvalTimeline: { type: "string" },
                      fees: { type: "string" }
                    },
                    required: ["market", "regulatoryBody", "requiredDocuments", "approvalTimeline", "fees"],
                    additionalProperties: false
                  }
                },
                claimsAnalysis: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      claim: { type: "string" },
                      allowed: { type: "boolean" },
                      claimType: { type: "string" },
                      requiredEvidence: { type: "string" },
                      suggestedWording: { type: "string" }
                    },
                    required: ["claim", "allowed", "claimType", "requiredEvidence", "suggestedWording"],
                    additionalProperties: false
                  }
                },
                recommendations: { type: "array", items: { type: "string" } },
                riskAreas: { type: "array", items: { type: "string" } }
              },
              required: ["compoundClassification", "marketRequirements", "claimsAnalysis", "recommendations", "riskAreas"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      // Determine compound type
      const hasNovelFood = results.compoundClassification?.some((c: any) => c.novelFoodStatus);

      await db.updateRegulatoryCheckPhase(input.projectId, {
        compoundType: hasNovelFood ? "novel_food" : "existing",
        thaifdaRequirements: results.marketRequirements?.find((m: any) => m.market.toLowerCase().includes("thai")),
        fdaRequirements: results.marketRequirements?.find((m: any) => m.market.toLowerCase().includes("us") || m.market.toLowerCase().includes("fda")),
        efsaRequirements: results.marketRequirements?.find((m: any) => m.market.toLowerCase().includes("eu") || m.market.toLowerCase().includes("efsa")),
        requiredDocuments: results.marketRequirements?.flatMap((m: any) => m.requiredDocuments),
        allowedClaims: results.claimsAnalysis?.filter((c: any) => c.allowed),
        restrictedClaims: results.claimsAnalysis?.filter((c: any) => !c.allowed),
        regulatoryNotes: results.recommendations?.join("\n"),
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      compoundType: z.enum(["existing", "novel_food"]).optional(),
      approvalStatus: z.string().optional(),
      regulatoryNotes: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
      }
      
      await db.updateRegulatoryCheckPhase(projectId, updateData);
      return { success: true };
    }),
});

// Phase 7: Launch router
const launchRouter = router({
  get: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getLaunchPhase(input.projectId);
    }),

  // Generate Launch Summary
  generateLaunchSummary: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      // Get all phase data
      const phases = await db.getAllPhasesForProject(input.projectId);

      const response = await invokeLLM({
        messages: [
          {
            role: "system",
            content: `You are a senior nutraceutical product launch strategist with expertise in:
- Product commercialization from R&D to market
- Q1 journal publication preparation for research-backed products
- Patent filing strategy for novel formulations
- GMP manufacturing partner selection and tech transfer
- Evidence-based marketing with regulatory-compliant claims
- Post-market surveillance and pharmacovigilance
- Thai and international market entry strategies
Provide results in JSON format with actionable commercial strategies.`
          },
          {
            role: "user",
            content: `Generate industrial-grade launch package for project: ${project.name}

Phase Data:
- Idea: ${JSON.stringify(phases.ideaGeneration)}
- Screening: ${JSON.stringify(phases.aiScreening)}
- Safety: ${JSON.stringify(phases.safetyAssessment)}
- Optimization: ${JSON.stringify(phases.optimization)}
- Substantiation: ${JSON.stringify(phases.substantiation)}
- Regulatory: ${JSON.stringify(phases.regulatoryCheck)}

Generate comprehensive launch documentation:
1. Product Summary:
   - Product name, tagline, and positioning statement
   - Key ingredients with evidence-backed dosages
   - Unique selling propositions (USPs) based on research data
   - Target audience profile with market sizing
2. Publication Strategy (Q1 Journal):
   - Recommended target journals (Impact Factor > 3.0)
   - Manuscript structure following IMRAD format
   - Key findings to highlight from each research phase
   - Timeline for manuscript preparation and submission
3. Patent Assessment:
   - Patentable elements (novel formulation, delivery system, combination)
   - Prior art analysis summary
   - Patent filing strategy (provisional vs utility)
4. Manufacturing Readiness:
   - GMP manufacturing requirements
   - Scale-up considerations from lab to production
   - Quality control testing protocol
   - Batch size recommendations
5. Marketing Strategy:
   - Evidence-based marketing messages (regulatory compliant)
   - Digital marketing channels and content strategy
   - Healthcare professional engagement plan
   - Pricing strategy based on competitive analysis
6. Launch Checklist:
   - Pre-launch (regulatory, manufacturing, marketing preparation)
   - Launch day activities
   - Post-launch monitoring metrics
7. Post-Launch Surveillance:
   - Adverse event monitoring protocol
   - Customer feedback collection system
   - Efficacy tracking and real-world evidence collection
   - Product iteration roadmap`
          }
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "launch_summary",
            strict: true,
            schema: {
              type: "object",
              properties: {
                productSummary: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    tagline: { type: "string" },
                    description: { type: "string" },
                    keyIngredients: { type: "array", items: { type: "string" } },
                    benefits: { type: "array", items: { type: "string" } },
                    targetAudience: { type: "string" }
                  },
                  required: ["name", "tagline", "description", "keyIngredients", "benefits", "targetAudience"],
                  additionalProperties: false
                },
                marketingStrategy: {
                  type: "object",
                  properties: {
                    positioning: { type: "string" },
                    keyMessages: { type: "array", items: { type: "string" } },
                    channels: { type: "array", items: { type: "string" } },
                    pricingStrategy: { type: "string" }
                  },
                  required: ["positioning", "keyMessages", "channels", "pricingStrategy"],
                  additionalProperties: false
                },
                launchChecklist: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      task: { type: "string" },
                      category: { type: "string" },
                      priority: { type: "string" }
                    },
                    required: ["task", "category", "priority"],
                    additionalProperties: false
                  }
                },
                postLaunchPlan: {
                  type: "object",
                  properties: {
                    monitoringMetrics: { type: "array", items: { type: "string" } },
                    feedbackChannels: { type: "array", items: { type: "string" } },
                    iterationPlan: { type: "string" }
                  },
                  required: ["monitoringMetrics", "feedbackChannels", "iterationPlan"],
                  additionalProperties: false
                }
              },
              required: ["productSummary", "marketingStrategy", "launchChecklist", "postLaunchPlan"],
              additionalProperties: false
            }
          }
        }
      });

      const content = response.choices[0].message.content;
const results = JSON.parse(typeof content === 'string' ? content : JSON.stringify(content) || "{}");

      await db.updateLaunchPhase(input.projectId, {
        finalProductName: results.productSummary?.name,
        productDescription: results.productSummary?.description,
        targetMarket: results.productSummary?.targetAudience,
        marketingStrategy: JSON.stringify(results.marketingStrategy),
        pricingStrategy: results.marketingStrategy?.pricingStrategy,
        distributionChannels: results.marketingStrategy?.channels,
        launchChecklist: results.launchChecklist,
        postLaunchMonitoring: JSON.stringify(results.postLaunchPlan),
      });

      // Notify owner that project is ready for launch
      await notifyOwner({
        title: `🎉 Launch Summary Generated: ${project.name}`,
        content: `The launch summary for "${project.name}" has been generated. The product is ready for final review before market launch.`,
      });

      return results;
    }),

  update: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      isCompleted: z.boolean().optional(),
      finalProductName: z.string().optional(),
      productDescription: z.string().optional(),
      packagingDetails: z.string().optional(),
      targetMarket: z.string().optional(),
      marketingStrategy: z.string().optional(),
      pricingStrategy: z.string().optional(),
      launchDate: z.date().optional(),
      manufacturingPartner: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { projectId, ...data } = input;
      const project = await db.getProjectById(projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      
      const updateData: any = { ...data };
      if (data.isCompleted) {
        updateData.completedAt = new Date();
        
        // Update project status to completed
        await db.updateProject(projectId, ctx.user.id, { status: "completed" });
        
        // Notify owner
        await notifyOwner({
          title: `✅ Project Completed: ${project.name}`,
          content: `The project "${project.name}" has been marked as completed and is ready for launch!`,
        });
      }
      
      await db.updateLaunchPhase(projectId, updateData);
      return { success: true };
    }),
});

// Document router
const documentRouter = router({
  list: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      phase: phaseEnum.optional(),
    }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }
      return db.getDocumentsByProject(input.projectId, input.phase);
    }),

  upload: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      phase: phaseEnum,
      category: documentCategoryEnum,
      name: z.string(),
      description: z.string().optional(),
      fileData: z.string(), // base64 encoded
      fileType: z.string(),
      fileSize: z.number(),
      tags: z.array(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      // Upload to S3
      const fileBuffer = Buffer.from(input.fileData, "base64");
      const fileKey = `projects/${input.projectId}/${input.phase}/${nanoid()}-${input.name}`;
      const { url } = await storagePut(fileKey, fileBuffer, input.fileType);

      // Save to database
      const docId = await db.createDocument({
        projectId: input.projectId,
        phase: input.phase,
        category: input.category,
        name: input.name,
        description: input.description || null,
        fileUrl: url,
        fileKey: fileKey,
        fileType: input.fileType,
        fileSize: input.fileSize,
        uploadedBy: ctx.user.id,
        tags: input.tags || null,
      });

      await db.logActivity({
        projectId: input.projectId,
        userId: ctx.user.id,
        action: "document_uploaded",
        phase: input.phase,
        details: `Uploaded document: ${input.name}`,
      });

      return { id: docId, url };
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteDocument(input.id, ctx.user.id);
      return { success: true };
    }),
});

// ============ EXPORT ROUTER ============

const exportRouter = router({
  // Generate IMRAD report HTML and upload to S3
  generateReport: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      language: z.enum(["th", "en"]).default("th"),
      includePhases: z.array(z.string()).default([
        "ai_screening", "safety_assessment", "optimization",
        "substantiation", "regulatory_check", "launch"
      ]),
      authorName: z.string().optional(),
      institution: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Verify project ownership
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      // Get all phase data
      const phases = await db.getAllPhasesForProject(input.projectId);

      const phaseData: PhaseDataBundle = {
        project: {
          name: project.name,
          description: project.description,
          currentPhase: project.currentPhase,
          status: project.status,
          createdAt: project.createdAt,
        },
        ideaGeneration: phases.ideaGeneration,
        aiScreening: phases.aiScreening,
        safetyAssessment: phases.safetyAssessment,
        optimization: phases.optimization,
        substantiation: phases.substantiation,
        regulatoryCheck: phases.regulatoryCheck,
        launch: phases.launch,
      };

      const config: ReportConfig = {
        language: input.language,
        includePhases: input.includePhases,
        authorName: input.authorName,
        institution: input.institution,
      };

      // Generate HTML report
      const html = generateReportHTML(phaseData, config);

      // Upload HTML to S3
      const timestamp = Date.now();
      const fileKey = `reports/${input.projectId}/imrad-report-${timestamp}-${nanoid(6)}.html`;
      const { url } = await storagePut(fileKey, html, "text/html");

      // Log activity
      await db.logActivity({
        projectId: input.projectId,
        userId: ctx.user.id,
        action: "export_report",
        phase: project.currentPhase as any,
        details: `Generated IMRAD report (${input.language.toUpperCase()})`,
      });

      return {
        url,
        fileKey,
        format: "html",
        language: input.language,
        generatedAt: new Date().toISOString(),
      };
    }),

  // Get report preview data (without generating PDF)
  getReportPreview: protectedProcedure
    .input(z.object({
      projectId: z.number(),
    }))
    .query(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) {
        throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });
      }

      const phases = await db.getAllPhasesForProject(input.projectId);

      // Calculate completeness for each phase
      const phaseCompleteness: Record<string, boolean> = {
        idea_generation: !!phases.ideaGeneration?.isCompleted || !!phases.ideaGeneration?.productCategory,
        ai_screening: !!phases.aiScreening?.virtualScreeningResults || !!phases.aiScreening?.molecularDockingResults,
        safety_assessment: !!phases.safetyAssessment?.qsarResults || !!phases.safetyAssessment?.overallSafetyScore,
        optimization: !!phases.optimization?.finalFormula || !!phases.optimization?.bioavailabilityScore,
        substantiation: !!phases.substantiation?.literatureReferences || !!phases.substantiation?.digitalTwinResults,
        regulatory_check: !!phases.regulatoryCheck?.allowedClaims || !!phases.regulatoryCheck?.regulatoryNotes,
        launch: !!phases.launch?.finalProductName || !!phases.launch?.productDescription,
      };

      const completedPhases = Object.entries(phaseCompleteness)
        .filter(([, v]) => v)
        .map(([k]) => k);

      return {
        projectName: project.name,
        currentPhase: project.currentPhase,
        phaseCompleteness,
        completedPhases,
        totalPhases: 7,
        completedCount: completedPhases.length,
      };
    }),
});

// ============ AI CONNECTION ROUTER ============

const aiToolNameEnum = z.enum(["claude", "chatgpt", "gemini", "perplexity", "elicit", "paperpal", "consensus", "scispace", "researchrabbit"]);

const aiConnectionRouter = router({
  // Get all tool configurations
  getToolsConfig: publicProcedure.query(() => {
    return Object.values(AI_TOOLS_CONFIG);
  }),

  // Get user's saved connections
  getConnections: protectedProcedure.query(async ({ ctx }) => {
    return db.getAiConnectionsByUser(ctx.user.id);
  }),

  // Save or update a connection
  upsertConnection: protectedProcedure
    .input(z.object({
      toolName: aiToolNameEnum,
      apiKey: z.string().optional(),
      baseUrl: z.string().optional(),
      model: z.string().optional(),
      isActive: z.boolean().optional(),
      settings: z.any().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const id = await db.upsertAiConnection(ctx.user.id, input);
      return { id, success: true };
    }),

  // Delete a connection
  deleteConnection: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteAiConnection(input.id, ctx.user.id);
      return { success: true };
    }),

  // Test a connection
  testConnection: protectedProcedure
    .input(z.object({
      toolName: aiToolNameEnum,
      apiKey: z.string().optional(),
      model: z.string().optional(),
      baseUrl: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const result = await testConnection(
        input.toolName as AIToolName,
        input.apiKey,
        input.model,
        input.baseUrl
      );
      return result;
    }),

  // Call an AI tool
  callTool: protectedProcedure
    .input(z.object({
      toolName: aiToolNameEnum,
      systemPrompt: z.string(),
      userPrompt: z.string(),
      apiKey: z.string().optional(),
      model: z.string().optional(),
      baseUrl: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // If no API key provided, try to get from saved connections
      let apiKey = input.apiKey;
      if (!apiKey) {
        const connections = await db.getAiConnectionsByUser(ctx.user.id);
        const saved = connections.find(c => c.toolName === input.toolName && c.isActive);
        if (saved) apiKey = saved.apiKey || undefined;
      }

      const result = await callAITool({
        tool: input.toolName as AIToolName,
        systemPrompt: input.systemPrompt,
        userPrompt: input.userPrompt,
        apiKey,
        model: input.model,
        baseUrl: input.baseUrl,
      });

      return result;
    }),
});

// ============ RESEARCH REPORT ROUTER ============

const reportTypeEnum = z.enum(["five_chapter", "q1_manuscript", "imrad_export"]);

const reportRouter = router({
  // Get available Q1 journals
  getJournals: publicProcedure.query(() => {
    return getAvailableJournals();
  }),

  // Get reports for a project
  getByProject: protectedProcedure
    .input(z.object({ projectId: z.number() }))
    .query(async ({ ctx, input }) => {
      return db.getResearchReportsByProject(input.projectId);
    }),

  // Get all reports for current user
  getMyReports: protectedProcedure.query(async ({ ctx }) => {
    return db.getResearchReportsByUser(ctx.user.id);
  }),

  // Get single report
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      return db.getResearchReportById(input.id);
    }),

  // Generate a 5-chapter report
  generateFiveChapter: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      language: z.enum(["th", "en"]),
      authorName: z.string(),
      institution: z.string(),
      coAuthors: z.array(z.string()).optional(),
      title: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });

      const phases = await db.getAllPhasesForProject(input.projectId);
      const connections = await db.getAiConnectionsByUser(ctx.user.id);

      // Build tool connections map
      const toolConnections: Record<string, { apiKey?: string; model?: string; baseUrl?: string }> = {};
      for (const conn of connections) {
        if (conn.isActive && conn.apiKey) {
          toolConnections[conn.toolName] = {
            apiKey: conn.apiKey || undefined,
            model: conn.model || undefined,
            baseUrl: conn.baseUrl || undefined,
          };
        }
      }

      const phaseData: ProjectPhaseData = {
        project: {
          name: project.name,
          description: project.description,
          currentPhase: project.currentPhase,
          status: project.status,
        },
        ideaGeneration: phases.ideaGeneration,
        aiScreening: phases.aiScreening,
        safetyAssessment: phases.safetyAssessment,
        optimization: phases.optimization,
        substantiation: phases.substantiation,
        regulatoryCheck: phases.regulatoryCheck,
        launch: phases.launch,
      };

      const reportConfig: ReportGenerationConfig = {
        language: input.language,
        authorName: input.authorName,
        institution: input.institution,
        coAuthors: input.coAuthors,
        aiToolConnections: toolConnections,
      };

      // Create report record
      const reportTitle = input.title || (input.language === "th"
        ? `รายงานวิจัยฉบับสมบูรณ์: ${project.name}`
        : `Complete Research Report: ${project.name}`);

      const reportId = await db.createResearchReport({
        projectId: input.projectId,
        userId: ctx.user.id,
        reportType: "five_chapter",
        title: reportTitle,
        language: input.language,
        status: "generating",
        authorName: input.authorName,
        institution: input.institution,
        coAuthors: input.coAuthors,
      });

      // Generate all 5 chapters
      const allAiToolsUsed: string[] = [];
      const chapters: Record<string, any> = {};

      for (const key of ["chapter1", "chapter2", "chapter3", "chapter4", "chapter5"] as const) {
        try {
          const result = await generateChapter(key, phaseData, reportConfig);
          chapters[key] = {
            title: result.title,
            sections: result.sections,
            references: JSON.parse(result.content).references || [],
          };
          allAiToolsUsed.push(...result.aiToolsUsed);
        } catch (error: any) {
          chapters[key] = {
            title: key,
            sections: [{ heading: "Error", content: `Failed to generate: ${error.message}` }],
            references: [],
          };
        }
      }

      // Generate HTML
      const html = generateFiveChapterHTML(chapters, reportConfig, project.name);
      const fileKey = `reports/${input.projectId}/five-chapter-${Date.now()}-${nanoid(6)}.html`;
      const { url } = await storagePut(fileKey, html, "text/html");

      // Update report record
      await db.updateResearchReport(reportId, {
        chapter1: chapters.chapter1,
        chapter2: chapters.chapter2,
        chapter3: chapters.chapter3,
        chapter4: chapters.chapter4,
        chapter5: chapters.chapter5,
        exportUrl: url,
        aiToolsUsed: allAiToolsUsed,
        status: "completed",
      });

      await db.logActivity({
        projectId: input.projectId,
        userId: ctx.user.id,
        action: "generate_five_chapter_report",
        phase: project.currentPhase as any,
        details: `Generated 5-chapter report (${input.language.toUpperCase()})`,
      });

      return {
        reportId,
        url,
        chapters: Object.keys(chapters),
        aiToolsUsed: allAiToolsUsed,
      };
    }),

  // Generate Q1 journal manuscript
  generateQ1Manuscript: protectedProcedure
    .input(z.object({
      projectId: z.number(),
      language: z.enum(["th", "en"]),
      authorName: z.string(),
      institution: z.string(),
      coAuthors: z.array(z.string()).optional(),
      targetJournal: z.string(),
      manuscriptType: z.enum(["original_research", "review", "systematic_review", "meta_analysis"]),
      wordLimit: z.number().optional(),
      title: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const project = await db.getProjectById(input.projectId, ctx.user.id);
      if (!project) throw new TRPCError({ code: "NOT_FOUND", message: "Project not found" });

      const phases = await db.getAllPhasesForProject(input.projectId);
      const connections = await db.getAiConnectionsByUser(ctx.user.id);

      const toolConnections: Record<string, { apiKey?: string; model?: string; baseUrl?: string }> = {};
      for (const conn of connections) {
        if (conn.isActive && conn.apiKey) {
          toolConnections[conn.toolName] = {
            apiKey: conn.apiKey || undefined,
            model: conn.model || undefined,
            baseUrl: conn.baseUrl || undefined,
          };
        }
      }

      const phaseData: ProjectPhaseData = {
        project: {
          name: project.name,
          description: project.description,
          currentPhase: project.currentPhase,
          status: project.status,
        },
        ideaGeneration: phases.ideaGeneration,
        aiScreening: phases.aiScreening,
        safetyAssessment: phases.safetyAssessment,
        optimization: phases.optimization,
        substantiation: phases.substantiation,
        regulatoryCheck: phases.regulatoryCheck,
        launch: phases.launch,
      };

      const manuscriptConfig: Q1ManuscriptConfig = {
        language: input.language,
        authorName: input.authorName,
        institution: input.institution,
        coAuthors: input.coAuthors,
        targetJournal: input.targetJournal,
        manuscriptType: input.manuscriptType,
        wordLimit: input.wordLimit,
        aiToolConnections: toolConnections,
      };

      const reportId = await db.createResearchReport({
        projectId: input.projectId,
        userId: ctx.user.id,
        reportType: "q1_manuscript",
        title: input.title || `Q1 Manuscript: ${project.name}`,
        language: input.language,
        status: "generating",
        authorName: input.authorName,
        institution: input.institution,
        coAuthors: input.coAuthors,
        targetJournal: input.targetJournal,
      });

      const manuscript = await generateQ1Manuscript(phaseData, manuscriptConfig);

      // Get journal display name
      const journals = getAvailableJournals();
      const journalInfo = journals.find(j => j.key === input.targetJournal);
      const journalName = journalInfo?.name || input.targetJournal;

      const html = generateQ1ManuscriptHTML(manuscript, manuscriptConfig, journalName);
      const fileKey = `reports/${input.projectId}/q1-manuscript-${Date.now()}-${nanoid(6)}.html`;
      const { url } = await storagePut(fileKey, html, "text/html");

      await db.updateResearchReport(reportId, {
        abstract: manuscript.abstract,
        keywords: manuscript.keywords,
        references: manuscript.references,
        chapter1: { sections: manuscript.sections },
        exportUrl: url,
        aiToolsUsed: manuscript.aiToolsUsed,
        status: "completed",
        targetJournal: input.targetJournal,
      });

      await db.logActivity({
        projectId: input.projectId,
        userId: ctx.user.id,
        action: "generate_q1_manuscript",
        phase: project.currentPhase as any,
        details: `Generated Q1 manuscript for ${journalName}`,
      });

      return {
        reportId,
        url,
        title: manuscript.title,
        abstract: manuscript.abstract,
        keywords: manuscript.keywords,
        aiToolsUsed: manuscript.aiToolsUsed,
      };
    }),

  // Delete a report
  deleteReport: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      await db.deleteResearchReport(input.id, ctx.user.id);
      return { success: true };
    }),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    login: publicProcedure
      .input(
        z.object({
          email: z.string().email().optional(),
          name: z.string().min(1).max(255).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const email = input.email?.trim() || "demo@nutraforge.ai";
        const name = input.name?.trim() || email.split("@")[0] || "NutraForge User";
        const openId = email;

        await db.upsertUser({
          openId,
          name,
          email,
          loginMethod: "local",
          lastSignedIn: new Date(),
        });

        const sessionToken = await sdk.createSessionToken(openId, {
          name,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        const user = await db.getUserByOpenId(openId);
        return user ?? null;
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  project: projectRouter,
  ideaGeneration: ideaGenerationRouter,
  aiScreening: aiScreeningRouter,
  safetyAssessment: safetyAssessmentRouter,
  optimization: optimizationRouter,
  substantiation: substantiationRouter,
  regulatoryCheck: regulatoryCheckRouter,
  launch: launchRouter,
  document: documentRouter,
  export: exportRouter,
  aiConnection: aiConnectionRouter,
  report: reportRouter,
});

export type AppRouter = typeof appRouter;
