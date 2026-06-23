import { describe, it, expect } from "vitest";
import { generateReportHTML } from "./pdfReport";
import type { PhaseDataBundle, ReportConfig } from "./pdfReport";

// Mock phase data for testing
const mockPhaseData: PhaseDataBundle = {
  project: {
    name: "Test Cardiovascular Supplement",
    description: "A test project for heart health supplement",
    currentPhase: "optimization",
    status: "in_progress",
    createdAt: new Date("2024-01-15"),
  },
  ideaGeneration: {
    productCategory: "heart_health",
    targetAudience: "ผู้สูงอายุ 50-70 ปี",
    problemStatement: "ผู้สูงอายุมีความเสี่ยงสูงต่อโรคหัวใจและหลอดเลือด",
    desiredOutcome: "ลดความเสี่ยงโรคหัวใจด้วยสารจากธรรมชาติ",
    marketResearch: "ตลาดอาหารเสริมหัวใจเติบโต 8% ต่อปี",
    isCompleted: true,
  },
  aiScreening: {
    virtualScreeningResults: JSON.stringify({
      compounds: [
        { name: "Coenzyme Q10", mechanism: "Antioxidant, mitochondrial support", efficacyScore: 92, evidenceLevel: "In Silico Level 2" },
        { name: "Omega-3 EPA/DHA", mechanism: "Anti-inflammatory, lipid modulation", efficacyScore: 95, evidenceLevel: "In Silico Level 3" },
        { name: "Resveratrol", mechanism: "SIRT1 activation, endothelial protection", efficacyScore: 85, evidenceLevel: "In Silico Level 2" },
      ],
    }),
    selectedCompounds: JSON.stringify([
      { name: "Coenzyme Q10", compound: "CoQ10" },
      { name: "Omega-3 EPA/DHA" },
    ]),
    molecularDockingResults: JSON.stringify({
      dockingResults: [
        { compound: "Coenzyme Q10", target: "Complex I (NADH dehydrogenase)", bindingAffinity: -8.2, interactions: ["H-bond", "Hydrophobic"] },
        { compound: "Resveratrol", target: "SIRT1", bindingAffinity: -7.5, interactions: ["H-bond", "Pi-stacking"] },
      ],
    }),
    networkPharmacologyResults: JSON.stringify({
      ppiNetwork: { nodes: 45, edges: 128 },
      hubGenes: [{ name: "TNF" }, { name: "IL6" }, { name: "AKT1" }],
      summary: "Network analysis reveals multi-target cardiovascular protection",
    }),
    aiAnalysisSummary: "AI analysis identified CoQ10 and Omega-3 as primary candidates with strong binding affinity and multi-pathway effects.",
    isCompleted: true,
  },
  safetyAssessment: {
    qsarResults: JSON.stringify({
      toxicityResults: [
        { compound: "Coenzyme Q10", ld50: 5000, toxicityClass: "Class 5 (safe)", amesTest: "Negative", overallRisk: "Low" },
        { compound: "Omega-3 EPA/DHA", ld50: 4800, toxicityClass: "Class 5 (safe)", amesTest: "Negative", overallRisk: "Low" },
      ],
    }),
    overallSafetyScore: 88,
    riskAssessment: "All compounds show favorable safety profiles with low toxicity risk",
    safetyRecommendations: "Recommended dosages are within safe limits for daily consumption",
    isCompleted: true,
  },
  optimization: {
    bioavailabilityScore: 82,
    finalFormula: JSON.stringify([
      { compound: "Coenzyme Q10", optimizedAmount: "200mg", form: "Ubiquinol (reduced form)" },
      { compound: "Omega-3 EPA/DHA", optimizedAmount: "1000mg", form: "Triglyceride form" },
    ]),
    dosageRecommendations: "รับประทานวันละ 1 แคปซูล หลังอาหาร",
    deliveryMethod: "Softgel capsule",
    isCompleted: true,
  },
  substantiation: {
    clinicalEvidenceSummary: "Strong evidence from 15 RCTs supporting cardiovascular benefits of CoQ10 and Omega-3",
    digitalTwinResults: JSON.stringify({
      simulationResults: {
        virtualPatients: 10000,
        responderRate: 78,
        averageEfficacy: 72,
        timeToEffect: "4-6 weeks",
        confidenceInterval: "95% CI: 68-76%",
      },
    }),
    claimsSupported: JSON.stringify(["Supports heart health", "Maintains healthy cholesterol levels"]),
    isCompleted: true,
  },
  regulatoryCheck: {
    compoundType: "existing",
    allowedClaims: JSON.stringify(["Structure/Function: Supports cardiovascular health"]),
    regulatoryNotes: "All compounds are approved for use in dietary supplements",
    approvalStatus: "Eligible for registration",
    isCompleted: true,
  },
  launch: {
    finalProductName: "CardioVita Plus",
    productDescription: "Premium cardiovascular health supplement with CoQ10 and Omega-3",
    isCompleted: false,
  },
};

describe("IMRAD Report Generator", () => {
  describe("generateReportHTML - Thai language", () => {
    const config: ReportConfig = {
      language: "th",
      includePhases: [
        "ai_screening",
        "safety_assessment",
        "optimization",
        "substantiation",
        "regulatory_check",
        "launch",
      ],
      authorName: "ดร.ทดสอบ ทดสอบ",
      institution: "มหาวิทยาลัยทดสอบ",
    };

    it("should generate valid HTML document", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("<!DOCTYPE html>");
      expect(html).toContain('<html lang="th">');
      expect(html).toContain("</html>");
    });

    it("should include title page with project info", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("รายงานวิจัย");
      expect(html).toContain("หัวใจและหลอดเลือด");
      expect(html).toContain("Test Cardiovascular Supplement");
      expect(html).toContain("ดร.ทดสอบ ทดสอบ");
      expect(html).toContain("มหาวิทยาลัยทดสอบ");
    });

    it("should include abstract section", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("บทคัดย่อ");
      expect(html).toContain("คำสำคัญ:");
      expect(html).toContain("In Silico");
    });

    it("should include IMRAD sections", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("1. บทนำ (Introduction)");
      expect(html).toContain("2. วิธีดำเนินการวิจัย (Methods)");
      expect(html).toContain("3. ผลการวิจัย (Results)");
      expect(html).toContain("4. อภิปรายผล (Discussion)");
    });

    it("should include methodology details", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("Virtual Screening");
      expect(html).toContain("Molecular Docking");
      expect(html).toContain("Network Pharmacology");
      expect(html).toContain("ADMET Prediction");
      expect(html).toContain("AutoDock Vina");
      expect(html).toContain("SwissADME");
    });

    it("should include compound data in results", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("Coenzyme Q10");
      expect(html).toContain("Omega-3 EPA/DHA");
      expect(html).toContain("-8.2");
    });

    it("should include safety scores", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("88/100");
      expect(html).toContain("Class 5 (safe)");
    });

    it("should include optimization data", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("82/100");
      expect(html).toContain("200mg");
      expect(html).toContain("Ubiquinol");
    });

    it("should include digital twin simulation results", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("10,000");
      expect(html).toContain("78");
      expect(html).toContain("4-6 weeks");
    });

    it("should include references section", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("เอกสารอ้างอิง");
      expect(html).toContain("SwissADME");
      expect(html).toContain("ProTox-3.0");
      expect(html).toContain("AutoDock Vina");
    });

    it("should include discussion with limitations", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("ข้อจำกัดของการศึกษา");
      expect(html).toContain("ข้อเสนอแนะ");
    });

    it("should include footer disclaimer", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("AI Supplement R&D Platform");
      expect(html).toContain("In Silico");
    });
  });

  describe("generateReportHTML - English language", () => {
    const config: ReportConfig = {
      language: "en",
      includePhases: [
        "ai_screening",
        "safety_assessment",
        "optimization",
        "substantiation",
        "regulatory_check",
      ],
      authorName: "Dr. Test Researcher",
      institution: "Test University",
    };

    it("should generate English HTML document", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain('<html lang="en">');
      expect(html).toContain("Research Report");
      expect(html).toContain("Dr. Test Researcher");
    });

    it("should include English IMRAD sections", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("1. Introduction");
      expect(html).toContain("2. Methods");
      expect(html).toContain("3. Results");
      expect(html).toContain("4. Discussion");
    });

    it("should include English abstract", () => {
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("Abstract");
      expect(html).toContain("Keywords:");
    });
  });

  describe("generateReportHTML - selective phases", () => {
    it("should only include selected phases in methods and results", () => {
      const config: ReportConfig = {
        language: "th",
        includePhases: ["ai_screening"],
      };
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("Virtual Screening");
      expect(html).toContain("Molecular Docking");
      // Should not contain optimization-specific content in methods
      expect(html).not.toContain("2.3 การปรับปรุงสูตร");
      expect(html).not.toContain("2.4 การยืนยันหลักฐาน");
    });

    it("should handle empty phase selection", () => {
      const config: ReportConfig = {
        language: "th",
        includePhases: [],
      };
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("ไม่มีข้อมูลเฟสที่เลือก");
    });
  });

  describe("generateReportHTML - missing data handling", () => {
    it("should handle null/undefined phase data gracefully", () => {
      const emptyData: PhaseDataBundle = {
        project: {
          name: "Empty Project",
          description: null,
          currentPhase: "idea_generation",
          status: "draft",
          createdAt: new Date(),
        },
        ideaGeneration: null,
        aiScreening: null,
        safetyAssessment: null,
        optimization: null,
        substantiation: null,
        regulatoryCheck: null,
        launch: null,
      };

      const config: ReportConfig = {
        language: "th",
        includePhases: ["ai_screening", "safety_assessment"],
      };

      const html = generateReportHTML(emptyData, config);
      expect(html).toContain("<!DOCTYPE html>");
      expect(html).toContain("Empty Project");
      // Should not throw errors
    });

    it("should handle malformed JSON in phase data", () => {
      const badData: PhaseDataBundle = {
        ...mockPhaseData,
        aiScreening: {
          ...mockPhaseData.aiScreening,
          virtualScreeningResults: "not-valid-json{",
        },
      };

      const config: ReportConfig = {
        language: "th",
        includePhases: ["ai_screening"],
      };

      // Should not throw
      const html = generateReportHTML(badData, config);
      expect(html).toContain("<!DOCTYPE html>");
    });
  });

  describe("generateReportHTML - CSS and styling", () => {
    it("should include print-ready CSS", () => {
      const config: ReportConfig = {
        language: "th",
        includePhases: ["ai_screening"],
      };
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("@media print");
      expect(html).toContain("page-break-after");
      expect(html).toContain("font-family");
    });

    it("should include Google Fonts import", () => {
      const config: ReportConfig = {
        language: "th",
        includePhases: [],
      };
      const html = generateReportHTML(mockPhaseData, config);
      expect(html).toContain("fonts.googleapis.com");
      expect(html).toContain("Sarabun");
    });
  });
});
