/**
 * Research Report Generator
 * - 5-Chapter Research Report (Thai academic format)
 * - Q1 Journal Manuscript (IMRAD international format)
 * 
 * Uses AI tools from the connector hub to generate each section
 */

import { callAITool, AIToolName } from "./aiConnector";
import { invokeLLM } from "./_core/llm";

export interface ProjectPhaseData {
  project: {
    name: string;
    description?: string | null;
    currentPhase: string;
    status: string;
    productCategory?: string;
  };
  ideaGeneration?: any;
  aiScreening?: any;
  safetyAssessment?: any;
  optimization?: any;
  substantiation?: any;
  regulatoryCheck?: any;
  launch?: any;
}

export interface ReportGenerationConfig {
  language: "th" | "en";
  authorName: string;
  institution: string;
  coAuthors?: string[];
  targetJournal?: string;
  aiToolConnections?: Record<string, { apiKey?: string; model?: string; baseUrl?: string }>;
}

// ============ CHAPTER PROMPT TEMPLATES ============

const CHAPTER_PROMPTS = {
  chapter1: {
    th: {
      title: "บทที่ 1 บทนำ",
      sections: ["1.1 ความเป็นมาและความสำคัญของปัญหา", "1.2 วัตถุประสงค์ของการวิจัย", "1.3 สมมติฐานการวิจัย", "1.4 ขอบเขตของการวิจัย", "1.5 นิยามศัพท์เฉพาะ", "1.6 ประโยชน์ที่คาดว่าจะได้รับ"],
      tools: ["claude", "perplexity", "consensus"] as AIToolName[]
    },
    en: {
      title: "Chapter 1: Introduction",
      sections: ["1.1 Background and Significance", "1.2 Research Objectives", "1.3 Research Hypotheses", "1.4 Scope of Study", "1.5 Definition of Terms", "1.6 Expected Benefits"],
      tools: ["claude", "perplexity", "consensus"] as AIToolName[]
    }
  },
  chapter2: {
    th: {
      title: "บทที่ 2 เอกสารและงานวิจัยที่เกี่ยวข้อง",
      sections: ["2.1 ทฤษฎีและแนวคิดที่เกี่ยวข้อง", "2.2 งานวิจัยที่เกี่ยวข้อง", "2.3 กรอบแนวคิดการวิจัย"],
      tools: ["elicit", "scispace", "researchrabbit"] as AIToolName[]
    },
    en: {
      title: "Chapter 2: Literature Review",
      sections: ["2.1 Theoretical Framework", "2.2 Related Research", "2.3 Conceptual Framework"],
      tools: ["elicit", "scispace", "researchrabbit"] as AIToolName[]
    }
  },
  chapter3: {
    th: {
      title: "บทที่ 3 วิธีดำเนินการวิจัย",
      sections: ["3.1 รูปแบบการวิจัย", "3.2 ประชากรและกลุ่มตัวอย่าง", "3.3 เครื่องมือที่ใช้ในการวิจัย", "3.4 การเก็บรวบรวมข้อมูล", "3.5 การวิเคราะห์ข้อมูล"],
      tools: ["chatgpt", "claude", "gemini"] as AIToolName[]
    },
    en: {
      title: "Chapter 3: Research Methodology",
      sections: ["3.1 Research Design", "3.2 Population and Sample", "3.3 Research Instruments", "3.4 Data Collection", "3.5 Data Analysis"],
      tools: ["chatgpt", "claude", "gemini"] as AIToolName[]
    }
  },
  chapter4: {
    th: {
      title: "บทที่ 4 ผลการวิจัย",
      sections: ["4.1 ผลการวิเคราะห์ข้อมูลทั่วไป", "4.2 ผลการวิเคราะห์ตามวัตถุประสงค์", "4.3 ผลการทดสอบสมมติฐาน"],
      tools: ["chatgpt", "gemini"] as AIToolName[]
    },
    en: {
      title: "Chapter 4: Results and Analysis",
      sections: ["4.1 General Data Analysis", "4.2 Analysis by Objectives", "4.3 Hypothesis Testing Results"],
      tools: ["chatgpt", "gemini"] as AIToolName[]
    }
  },
  chapter5: {
    th: {
      title: "บทที่ 5 สรุป อภิปรายผล และข้อเสนอแนะ",
      sections: ["5.1 สรุปผลการวิจัย", "5.2 อภิปรายผล", "5.3 ข้อจำกัดของการวิจัย", "5.4 ข้อเสนอแนะ"],
      tools: ["claude", "perplexity"] as AIToolName[]
    },
    en: {
      title: "Chapter 5: Discussion and Conclusion",
      sections: ["5.1 Summary of Findings", "5.2 Discussion", "5.3 Limitations", "5.4 Recommendations"],
      tools: ["claude", "perplexity"] as AIToolName[]
    }
  }
};

// ============ CHAPTER GENERATORS ============

function buildPhaseDataSummary(data: ProjectPhaseData): string {
  const parts: string[] = [];
  
  parts.push(`Project: ${data.project.name}`);
  if (data.project.description) parts.push(`Description: ${data.project.description}`);
  parts.push(`Category: ${data.project.productCategory || "supplement"}`);
  parts.push(`Current Phase: ${data.project.currentPhase}`);
  
  if (data.ideaGeneration) {
    parts.push(`\n--- Idea Generation ---`);
    parts.push(`Target Audience: ${data.ideaGeneration.targetAudience || "N/A"}`);
    parts.push(`Problem: ${data.ideaGeneration.problemStatement || "N/A"}`);
    parts.push(`Desired Outcome: ${data.ideaGeneration.desiredOutcome || "N/A"}`);
    if (data.ideaGeneration.marketResearch) parts.push(`Market Research: ${data.ideaGeneration.marketResearch}`);
  }
  
  if (data.aiScreening) {
    parts.push(`\n--- AI Screening ---`);
    if (data.aiScreening.virtualScreeningResults) parts.push(`Virtual Screening: ${JSON.stringify(data.aiScreening.virtualScreeningResults).substring(0, 2000)}`);
    if (data.aiScreening.molecularDockingResults) parts.push(`Molecular Docking: ${JSON.stringify(data.aiScreening.molecularDockingResults).substring(0, 2000)}`);
    if (data.aiScreening.networkPharmacologyResults) parts.push(`Network Pharmacology: ${JSON.stringify(data.aiScreening.networkPharmacologyResults).substring(0, 2000)}`);
    if (data.aiScreening.aiAnalysisSummary) parts.push(`AI Summary: ${data.aiScreening.aiAnalysisSummary}`);
  }
  
  if (data.safetyAssessment) {
    parts.push(`\n--- Safety Assessment ---`);
    if (data.safetyAssessment.qsarResults) parts.push(`QSAR: ${JSON.stringify(data.safetyAssessment.qsarResults).substring(0, 1500)}`);
    if (data.safetyAssessment.riskAssessment) parts.push(`Risk: ${data.safetyAssessment.riskAssessment}`);
    parts.push(`Safety Score: ${data.safetyAssessment.overallSafetyScore || "N/A"}`);
  }
  
  if (data.optimization) {
    parts.push(`\n--- Optimization ---`);
    if (data.optimization.finalFormula) parts.push(`Formula: ${JSON.stringify(data.optimization.finalFormula).substring(0, 1500)}`);
    parts.push(`Bioavailability: ${data.optimization.bioavailabilityScore || "N/A"}`);
    parts.push(`Delivery: ${data.optimization.deliveryMethod || "N/A"}`);
    if (data.optimization.dosageRecommendations) parts.push(`Dosage: ${data.optimization.dosageRecommendations}`);
  }
  
  if (data.substantiation) {
    parts.push(`\n--- Substantiation ---`);
    parts.push(`Approach: ${data.substantiation.approachType || "N/A"}`);
    if (data.substantiation.clinicalEvidenceSummary) parts.push(`Evidence: ${data.substantiation.clinicalEvidenceSummary}`);
    if (data.substantiation.digitalTwinResults) parts.push(`Digital Twin: ${JSON.stringify(data.substantiation.digitalTwinResults).substring(0, 1500)}`);
  }
  
  if (data.regulatoryCheck) {
    parts.push(`\n--- Regulatory ---`);
    if (data.regulatoryCheck.regulatoryNotes) parts.push(`Notes: ${data.regulatoryCheck.regulatoryNotes}`);
    parts.push(`Status: ${data.regulatoryCheck.approvalStatus || "N/A"}`);
  }
  
  if (data.launch) {
    parts.push(`\n--- Launch ---`);
    parts.push(`Product: ${data.launch.finalProductName || "N/A"}`);
    if (data.launch.productDescription) parts.push(`Description: ${data.launch.productDescription}`);
    if (data.launch.marketingStrategy) parts.push(`Marketing: ${data.launch.marketingStrategy}`);
  }
  
  return parts.join("\n");
}

export async function generateChapter(
  chapterKey: "chapter1" | "chapter2" | "chapter3" | "chapter4" | "chapter5",
  phaseData: ProjectPhaseData,
  config: ReportGenerationConfig
): Promise<{ title: string; content: string; sections: any[]; aiToolsUsed: string[] }> {
  const lang = config.language;
  const chapterConfig = CHAPTER_PROMPTS[chapterKey][lang];
  const dataSummary = buildPhaseDataSummary(phaseData);
  
  const langInstruction = lang === "th" 
    ? "เขียนเป็นภาษาไทยเชิงวิชาการ ใช้ศัพท์เทคนิคที่ถูกต้อง มีการอ้างอิงแหล่งข้อมูล"
    : "Write in formal academic English with proper technical terminology and citations";

  const systemPrompt = lang === "th"
    ? `คุณเป็นผู้เชี่ยวชาญด้านการเขียนรายงานวิจัยเชิงวิชาการระดับบัณฑิตศึกษา/วารสารวิชาการ
สาขา: การพัฒนาผลิตภัณฑ์อาหารเสริมด้วยวิธี In Silico (Computational Approach)
${langInstruction}

กำลังเขียน: ${chapterConfig.title}
หัวข้อย่อย: ${chapterConfig.sections.join(", ")}

ผู้วิจัย: ${config.authorName}
สถาบัน: ${config.institution}

คำแนะนำ:
- เขียนเนื้อหาแต่ละหัวข้อย่อยอย่างละเอียด ความยาวรวมไม่น้อยกว่า 2,000 คำ
- อ้างอิงเครื่องมือวิจัย (SwissADME, AutoDock Vina, STRING, ProTox-3.0 ฯลฯ) ตามข้อมูลจริง
- ใช้ข้อมูลจากผลการวิจัยที่ให้มาเป็นฐาน
- ระบุข้อจำกัดว่าเป็นการวิจัยแบบ In Silico เท่านั้น
- ใส่เลขอ้างอิง [1], [2], ... สำหรับแหล่งที่มา
- ส่งคืนผลลัพธ์เป็น JSON ตาม schema ที่กำหนด`
    : `You are an expert academic research report writer at graduate/journal level.
Field: Dietary Supplement Development using In Silico (Computational) Approach
${langInstruction}

Writing: ${chapterConfig.title}
Subsections: ${chapterConfig.sections.join(", ")}

Researcher: ${config.authorName}
Institution: ${config.institution}

Guidelines:
- Write detailed content for each subsection, minimum 2,000 words total
- Reference actual research tools (SwissADME, AutoDock Vina, STRING, ProTox-3.0, etc.)
- Base content on the provided research data
- Clearly state this is In Silico research only
- Include numbered citations [1], [2], ... for sources
- Return result as JSON per the specified schema`;

  const userPrompt = `Based on the following research project data, write ${chapterConfig.title}:

${dataSummary}

Write all subsections: ${chapterConfig.sections.join(", ")}

Return as JSON with this structure:
{
  "title": "${chapterConfig.title}",
  "sections": [
    {
      "heading": "section heading",
      "content": "detailed content with citations [1], [2]..."
    }
  ],
  "references": ["[1] Author et al. (Year). Title. Journal.", "[2] ..."]
}`;

  // Try to use the preferred AI tool, fallback to built-in LLM
  const preferredTool = chapterConfig.tools[0];
  const toolConnection = config.aiToolConnections?.[preferredTool];
  const aiToolsUsed: string[] = [];
  
  let content: string;
  
  if (toolConnection?.apiKey) {
    // Use external AI tool
    const result = await callAITool({
      tool: preferredTool,
      systemPrompt,
      userPrompt,
      apiKey: toolConnection.apiKey,
      model: toolConnection.model,
      baseUrl: toolConnection.baseUrl
    });
    content = result.content;
    aiToolsUsed.push(`${preferredTool}${result.usedDirectAPI ? " (Direct API)" : " (Simulation)"}`);
  } else {
    // Use built-in LLM
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "chapter_content",
          strict: true,
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              sections: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    heading: { type: "string" },
                    content: { type: "string" }
                  },
                  required: ["heading", "content"],
                  additionalProperties: false
                }
              },
              references: {
                type: "array",
                items: { type: "string" }
              }
            },
            required: ["title", "sections", "references"],
            additionalProperties: false
          }
        }
      }
    });
    content = (response.choices?.[0]?.message?.content as string) || "";
    aiToolsUsed.push("built-in-llm");
  }
  
  // Parse the response
  try {
    const parsed = JSON.parse(content);
    return {
      title: parsed.title || chapterConfig.title,
      content,
      sections: parsed.sections || [],
      aiToolsUsed
    };
  } catch {
    // If JSON parsing fails, wrap the content
    return {
      title: chapterConfig.title,
      content,
      sections: [{ heading: chapterConfig.title, content }],
      aiToolsUsed
    };
  }
}

// ============ Q1 MANUSCRIPT GENERATOR ============

export interface Q1ManuscriptConfig extends ReportGenerationConfig {
  targetJournal: string;
  manuscriptType: "original_research" | "review" | "systematic_review" | "meta_analysis";
  wordLimit?: number;
}

const Q1_JOURNAL_TEMPLATES: Record<string, { name: string; format: string; wordLimit: number; sections: string[] }> = {
  nutrients: {
    name: "Nutrients (MDPI)",
    format: "MDPI",
    wordLimit: 8000,
    sections: ["Abstract", "Introduction", "Materials and Methods", "Results", "Discussion", "Conclusions", "References"]
  },
  food_chemistry: {
    name: "Food Chemistry (Elsevier)",
    format: "Elsevier",
    wordLimit: 7000,
    sections: ["Abstract", "Introduction", "Materials and Methods", "Results and Discussion", "Conclusions", "References"]
  },
  ijms: {
    name: "International Journal of Molecular Sciences (MDPI)",
    format: "MDPI",
    wordLimit: 10000,
    sections: ["Abstract", "Introduction", "Results", "Discussion", "Materials and Methods", "Conclusions", "References"]
  },
  phytomedicine: {
    name: "Phytomedicine (Elsevier)",
    format: "Elsevier",
    wordLimit: 6000,
    sections: ["Abstract", "Introduction", "Materials and Methods", "Results", "Discussion", "Conclusions", "References"]
  },
  frontiers_pharmacology: {
    name: "Frontiers in Pharmacology",
    format: "Frontiers",
    wordLimit: 12000,
    sections: ["Abstract", "Introduction", "Materials and Methods", "Results", "Discussion", "Conclusion", "References"]
  },
  molecules: {
    name: "Molecules (MDPI)",
    format: "MDPI",
    wordLimit: 8000,
    sections: ["Abstract", "Introduction", "Results and Discussion", "Materials and Methods", "Conclusions", "References"]
  },
  custom: {
    name: "Custom Journal",
    format: "IMRAD",
    wordLimit: 8000,
    sections: ["Abstract", "Introduction", "Methods", "Results", "Discussion", "Conclusion", "References"]
  }
};

export function getAvailableJournals() {
  return Object.entries(Q1_JOURNAL_TEMPLATES).map(([key, val]) => ({
    key,
    name: val.name,
    format: val.format,
    wordLimit: val.wordLimit
  }));
}

export async function generateQ1Manuscript(
  phaseData: ProjectPhaseData,
  config: Q1ManuscriptConfig
): Promise<{ title: string; abstract: string; sections: any[]; references: string[]; keywords: string[]; aiToolsUsed: string[] }> {
  const dataSummary = buildPhaseDataSummary(phaseData);
  const journalTemplate = Q1_JOURNAL_TEMPLATES[config.targetJournal] || Q1_JOURNAL_TEMPLATES.custom;
  const wordLimit = config.wordLimit || journalTemplate.wordLimit;
  
  const langInstruction = config.language === "th"
    ? "เขียนเป็นภาษาอังกฤษเชิงวิชาการ (Q1 journals ต้องเป็นภาษาอังกฤษ) แต่ให้คำอธิบายภาษาไทยประกอบ"
    : "Write in formal academic English suitable for Q1 journal submission";

  const systemPrompt = `You are an expert scientific manuscript writer specializing in in silico supplement research.
Target Journal: ${journalTemplate.name}
Format: ${journalTemplate.format}
Word Limit: ${wordLimit} words
Manuscript Type: ${config.manuscriptType}
${langInstruction}

Required Sections: ${journalTemplate.sections.join(", ")}

Author: ${config.authorName}
Institution: ${config.institution}
${config.coAuthors?.length ? `Co-authors: ${config.coAuthors.join(", ")}` : ""}

Guidelines for Q1 Journal Submission:
- Use precise scientific language with quantitative data
- Include all computational parameters (software versions, settings, thresholds)
- Reference databases with URLs (PubChem, STRING, SwissADME, etc.)
- Report binding affinities in kcal/mol, ADMET parameters with units
- Include statistical measures (p-values, confidence intervals, effect sizes)
- Clearly state in silico limitations and need for experimental validation
- Follow ${journalTemplate.format} formatting guidelines
- Include structured abstract (Background, Methods, Results, Conclusion)
- Generate 5-8 keywords for indexing
- Format references in the journal's required style

Return as JSON with the specified schema.`;

  const userPrompt = `Generate a complete Q1 journal manuscript based on this research data:

${dataSummary}

Target: ${journalTemplate.name} (${journalTemplate.format} format, max ${wordLimit} words)

Return as JSON:
{
  "title": "manuscript title",
  "abstract": "structured abstract (250-300 words)",
  "keywords": ["keyword1", "keyword2", ...],
  "sections": [
    {
      "heading": "section name",
      "content": "detailed content with citations [1], [2]..."
    }
  ],
  "references": ["[1] Author et al. (Year). Title. Journal. DOI.", "[2] ..."],
  "highlights": ["highlight 1", "highlight 2", "highlight 3"],
  "graphicalAbstractDescription": "description for graphical abstract"
}`;

  const aiToolsUsed: string[] = [];
  
  // Use Claude as primary for manuscript writing
  const claudeConnection = config.aiToolConnections?.["claude"];
  let content: string;
  
  if (claudeConnection?.apiKey) {
    const result = await callAITool({
      tool: "claude",
      systemPrompt,
      userPrompt,
      apiKey: claudeConnection.apiKey,
      model: claudeConnection.model,
      baseUrl: claudeConnection.baseUrl
    });
    content = result.content;
    aiToolsUsed.push("claude (Direct API)");
  } else {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "q1_manuscript",
          strict: true,
          schema: {
            type: "object",
            properties: {
              title: { type: "string" },
              abstract: { type: "string" },
              keywords: { type: "array", items: { type: "string" } },
              sections: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    heading: { type: "string" },
                    content: { type: "string" }
                  },
                  required: ["heading", "content"],
                  additionalProperties: false
                }
              },
              references: { type: "array", items: { type: "string" } },
              highlights: { type: "array", items: { type: "string" } },
              graphicalAbstractDescription: { type: "string" }
            },
            required: ["title", "abstract", "keywords", "sections", "references", "highlights", "graphicalAbstractDescription"],
            additionalProperties: false
          }
        }
      }
    });
    content = (response.choices?.[0]?.message?.content as string) || "";
    aiToolsUsed.push("built-in-llm");
  }
  
  try {
    const parsed = JSON.parse(content);
    return {
      title: parsed.title || phaseData.project.name,
      abstract: parsed.abstract || "",
      sections: parsed.sections || [],
      references: parsed.references || [],
      keywords: parsed.keywords || [],
      aiToolsUsed
    };
  } catch {
    return {
      title: phaseData.project.name,
      abstract: "",
      sections: [{ heading: "Manuscript", content }],
      references: [],
      keywords: [],
      aiToolsUsed
    };
  }
}

// ============ REPORT HTML EXPORT ============

export function generateFiveChapterHTML(
  chapters: Record<string, any>,
  config: ReportGenerationConfig,
  projectName: string
): string {
  const lang = config.language;
  const isThaiLang = lang === "th";
  
  const titleText = isThaiLang
    ? `รายงานวิจัยฉบับสมบูรณ์: ${projectName}`
    : `Complete Research Report: ${projectName}`;
  
  let chaptersHTML = "";
  
  for (const [key, chapter] of Object.entries(chapters)) {
    if (!chapter || !chapter.sections) continue;
    
    chaptersHTML += `<div class="chapter" style="page-break-before: always;">`;
    chaptersHTML += `<h2 class="chapter-title">${chapter.title || key}</h2>`;
    
    for (const section of chapter.sections) {
      chaptersHTML += `<h3>${section.heading}</h3>`;
      chaptersHTML += `<div class="section-content">${formatContent(section.content)}</div>`;
    }
    
    if (chapter.references?.length) {
      chaptersHTML += `<div class="references"><h4>${isThaiLang ? "เอกสารอ้างอิง" : "References"}</h4><ol>`;
      for (const ref of chapter.references) {
        chaptersHTML += `<li>${ref}</li>`;
      }
      chaptersHTML += `</ol></div>`;
    }
    
    chaptersHTML += `</div>`;
  }
  
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${titleText}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;600;700&family=Noto+Serif+Thai:wght@400;700&display=swap');
    
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: 'Sarabun', 'Noto Serif Thai', serif;
      font-size: 16px;
      line-height: 1.8;
      color: #1a1a1a;
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 60px;
      background: white;
    }
    
    .cover-page {
      text-align: center;
      padding: 100px 40px;
      page-break-after: always;
    }
    
    .cover-page h1 {
      font-size: 28px;
      font-weight: 700;
      color: #1a365d;
      margin-bottom: 40px;
      line-height: 1.4;
    }
    
    .cover-page .author {
      font-size: 20px;
      margin: 20px 0;
      color: #2d3748;
    }
    
    .cover-page .institution {
      font-size: 18px;
      color: #4a5568;
      margin: 10px 0;
    }
    
    .cover-page .date {
      font-size: 16px;
      color: #718096;
      margin-top: 40px;
    }
    
    .cover-page .badge {
      display: inline-block;
      background: #ebf8ff;
      color: #2b6cb0;
      padding: 8px 20px;
      border-radius: 20px;
      font-size: 14px;
      margin-top: 20px;
    }
    
    .chapter { margin-bottom: 40px; }
    
    .chapter-title {
      font-size: 24px;
      font-weight: 700;
      color: #1a365d;
      border-bottom: 3px solid #3182ce;
      padding-bottom: 10px;
      margin-bottom: 30px;
    }
    
    h3 {
      font-size: 18px;
      font-weight: 600;
      color: #2d3748;
      margin: 25px 0 15px;
    }
    
    .section-content {
      text-align: justify;
      margin-bottom: 20px;
    }
    
    .section-content p { margin-bottom: 12px; text-indent: 40px; }
    
    .references { margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; }
    .references h4 { font-size: 16px; font-weight: 600; margin-bottom: 10px; }
    .references ol { padding-left: 20px; font-size: 14px; }
    .references li { margin-bottom: 6px; line-height: 1.5; }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 20px 0;
      font-size: 14px;
    }
    
    th, td {
      border: 1px solid #cbd5e0;
      padding: 10px 12px;
      text-align: left;
    }
    
    th { background: #edf2f7; font-weight: 600; color: #2d3748; }
    
    .toc { page-break-after: always; }
    .toc h2 { font-size: 22px; margin-bottom: 20px; }
    .toc ul { list-style: none; padding: 0; }
    .toc li { padding: 8px 0; border-bottom: 1px dotted #cbd5e0; }
    
    .print-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #3182ce;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 16px;
      font-family: 'Sarabun', sans-serif;
      box-shadow: 0 4px 12px rgba(49,130,206,0.3);
      z-index: 1000;
    }
    
    .print-btn:hover { background: #2b6cb0; }
    
    @media print {
      .print-btn { display: none; }
      body { padding: 20px 40px; font-size: 14px; }
      .cover-page { padding: 80px 20px; }
    }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">${isThaiLang ? "พิมพ์ / บันทึก PDF" : "Print / Save PDF"}</button>
  
  <div class="cover-page">
    <div class="badge">${isThaiLang ? "รายงานวิจัยฉบับสมบูรณ์ 5 บท" : "Complete 5-Chapter Research Report"}</div>
    <h1>${titleText}</h1>
    <div class="author">${isThaiLang ? "โดย" : "By"} ${config.authorName}</div>
    ${config.coAuthors?.length ? `<div class="author">${config.coAuthors.join(", ")}</div>` : ""}
    <div class="institution">${config.institution}</div>
    <div class="date">${new Date().toLocaleDateString(lang === "th" ? "th-TH" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
    <div class="badge" style="margin-top: 30px;">${isThaiLang ? "พัฒนาด้วย AI-Assisted In Silico Research Platform" : "Developed with AI-Assisted In Silico Research Platform"}</div>
  </div>
  
  ${chaptersHTML}
</body>
</html>`;
}

export function generateQ1ManuscriptHTML(
  manuscript: { title: string; abstract: string; sections: any[]; references: string[]; keywords: string[]; highlights?: string[]; graphicalAbstractDescription?: string },
  config: Q1ManuscriptConfig,
  journalName: string
): string {
  let sectionsHTML = "";
  for (const section of manuscript.sections) {
    sectionsHTML += `<div class="section">
      <h2>${section.heading}</h2>
      <div class="section-content">${formatContent(section.content)}</div>
    </div>`;
  }
  
  let refsHTML = "";
  if (manuscript.references?.length) {
    refsHTML = `<div class="section references-section">
      <h2>References</h2>
      <ol class="references-list">
        ${manuscript.references.map(r => `<li>${r}</li>`).join("\n")}
      </ol>
    </div>`;
  }
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${manuscript.title}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&family=Source+Sans+3:wght@300;400;600&display=swap');
    
    * { margin: 0; padding: 0; box-sizing: border-box; }
    
    body {
      font-family: 'Source Serif 4', Georgia, serif;
      font-size: 12pt;
      line-height: 2;
      color: #000;
      max-width: 750px;
      margin: 0 auto;
      padding: 40px 60px;
      background: white;
    }
    
    .journal-header {
      text-align: center;
      border-bottom: 2px solid #000;
      padding-bottom: 15px;
      margin-bottom: 30px;
      font-family: 'Source Sans 3', sans-serif;
    }
    
    .journal-name { font-size: 11pt; color: #666; text-transform: uppercase; letter-spacing: 2px; }
    .manuscript-type { font-size: 10pt; color: #999; margin-top: 5px; }
    
    .title {
      font-size: 18pt;
      font-weight: 700;
      text-align: center;
      margin: 30px 0 20px;
      line-height: 1.4;
    }
    
    .authors {
      text-align: center;
      font-size: 11pt;
      margin: 15px 0;
      font-family: 'Source Sans 3', sans-serif;
    }
    
    .affiliation {
      text-align: center;
      font-size: 10pt;
      color: #555;
      font-style: italic;
      margin-bottom: 20px;
      font-family: 'Source Sans 3', sans-serif;
    }
    
    .correspondence {
      text-align: center;
      font-size: 10pt;
      color: #333;
      margin-bottom: 30px;
      font-family: 'Source Sans 3', sans-serif;
    }
    
    .abstract-box {
      background: #f8f9fa;
      border: 1px solid #dee2e6;
      border-radius: 4px;
      padding: 20px 25px;
      margin: 25px 0;
    }
    
    .abstract-box h2 { font-size: 12pt; margin-bottom: 10px; }
    .abstract-box p { font-size: 11pt; text-align: justify; }
    
    .keywords {
      font-size: 10pt;
      margin: 15px 0 30px;
      font-family: 'Source Sans 3', sans-serif;
    }
    
    .keywords strong { font-weight: 600; }
    
    .highlights-box {
      background: #fff3cd;
      border: 1px solid #ffc107;
      border-radius: 4px;
      padding: 15px 20px;
      margin: 20px 0;
    }
    
    .highlights-box h3 { font-size: 11pt; margin-bottom: 8px; }
    .highlights-box ul { padding-left: 20px; font-size: 11pt; }
    .highlights-box li { margin-bottom: 4px; }
    
    .section { margin: 30px 0; }
    .section h2 {
      font-size: 14pt;
      font-weight: 700;
      margin-bottom: 15px;
      color: #000;
    }
    
    .section-content { text-align: justify; }
    .section-content p { margin-bottom: 12px; text-indent: 30px; }
    
    .references-section { border-top: 1px solid #dee2e6; padding-top: 20px; }
    .references-list { padding-left: 20px; font-size: 10pt; line-height: 1.6; }
    .references-list li { margin-bottom: 8px; }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
      font-size: 10pt;
    }
    
    th, td { border: 1px solid #dee2e6; padding: 8px 10px; text-align: left; }
    th { background: #f8f9fa; font-weight: 600; }
    
    .print-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #28a745;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      font-family: 'Source Sans 3', sans-serif;
      box-shadow: 0 4px 12px rgba(40,167,69,0.3);
      z-index: 1000;
    }
    
    .print-btn:hover { background: #218838; }
    
    @media print {
      .print-btn { display: none; }
      body { padding: 20px 40px; }
    }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save PDF</button>
  
  <div class="journal-header">
    <div class="journal-name">${journalName}</div>
    <div class="manuscript-type">${config.manuscriptType.replace(/_/g, " ").toUpperCase()}</div>
  </div>
  
  <h1 class="title">${manuscript.title}</h1>
  
  <div class="authors">
    ${config.authorName}${config.coAuthors?.length ? ", " + config.coAuthors.join(", ") : ""}
  </div>
  
  <div class="affiliation">${config.institution}</div>
  
  <div class="abstract-box">
    <h2>Abstract</h2>
    <p>${manuscript.abstract}</p>
  </div>
  
  <div class="keywords">
    <strong>Keywords:</strong> ${manuscript.keywords?.join("; ") || ""}
  </div>
  
  ${manuscript.highlights?.length ? `
  <div class="highlights-box">
    <h3>Highlights</h3>
    <ul>${manuscript.highlights.map(h => `<li>${h}</li>`).join("")}</ul>
  </div>` : ""}
  
  ${sectionsHTML}
  ${refsHTML}
</body>
</html>`;
}

function formatContent(text: string): string {
  if (!text) return "";
  // Split by double newlines for paragraphs, wrap in <p> tags
  return text
    .split(/\n\n+/)
    .map(p => p.trim())
    .filter(p => p.length > 0)
    .map(p => `<p>${p.replace(/\n/g, " ")}</p>`)
    .join("\n");
}
