import { describe, it, expect, vi } from "vitest";

// Test AI Connector module
describe("AI Connector Module", () => {
  it("should export AI_TOOLS_CONFIG with all 9 tools", async () => {
    const { AI_TOOLS_CONFIG } = await import("./aiConnector");
    expect(AI_TOOLS_CONFIG).toBeDefined();
    
    const toolNames = Object.keys(AI_TOOLS_CONFIG);
    expect(toolNames).toContain("claude");
    expect(toolNames).toContain("chatgpt");
    expect(toolNames).toContain("gemini");
    expect(toolNames).toContain("perplexity");
    expect(toolNames).toContain("elicit");
    expect(toolNames).toContain("paperpal");
    expect(toolNames).toContain("consensus");
    expect(toolNames).toContain("scispace");
    expect(toolNames).toContain("researchrabbit");
    expect(toolNames.length).toBe(9);
  });

  it("should have correct structure for each tool config", async () => {
    const { AI_TOOLS_CONFIG } = await import("./aiConnector");
    
    for (const [name, config] of Object.entries(AI_TOOLS_CONFIG)) {
      expect(config.name).toBe(name);
      expect(config.displayName).toBeTruthy();
      expect(config.description).toBeTruthy();
      expect(config.websiteUrl).toMatch(/^https?:\/\//);
      expect(typeof config.hasDirectAPI).toBe("boolean");
      expect(config.capabilities).toBeInstanceOf(Array);
      expect(config.capabilities.length).toBeGreaterThan(0);
      expect([1, 2, 3]).toContain(config.tier);
    }
  });

  it("should identify API tools vs research tools correctly", async () => {
    const { AI_TOOLS_CONFIG } = await import("./aiConnector");
    
    const apiTools = Object.values(AI_TOOLS_CONFIG).filter(t => t.hasDirectAPI);
    const researchTools = Object.values(AI_TOOLS_CONFIG).filter(t => !t.hasDirectAPI);
    
    // Claude, ChatGPT, Gemini, Perplexity should have direct API
    expect(apiTools.some(t => t.name === "claude")).toBe(true);
    expect(apiTools.some(t => t.name === "chatgpt")).toBe(true);
    expect(apiTools.some(t => t.name === "gemini")).toBe(true);
    expect(apiTools.some(t => t.name === "perplexity")).toBe(true);
    
    // Research tools should use simulation mode
    expect(researchTools.some(t => t.name === "researchrabbit")).toBe(true);
    expect(researchTools.some(t => t.name === "consensus")).toBe(true);
  });

  it("should have default models for API tools", async () => {
    const { AI_TOOLS_CONFIG } = await import("./aiConnector");
    
    const apiTools = Object.values(AI_TOOLS_CONFIG).filter(t => t.hasDirectAPI);
    for (const tool of apiTools) {
      expect(tool.defaultModel).toBeTruthy();
    }
  });

  it("should export callAITool function", async () => {
    const { callAITool } = await import("./aiConnector");
    expect(typeof callAITool).toBe("function");
  });

  it("should export testConnection function", async () => {
    const { testConnection } = await import("./aiConnector");
    expect(typeof testConnection).toBe("function");
  });
});

// Test Report Generator module
describe("Report Generator Module", () => {
  it("should export generateChapter function", async () => {
    const { generateChapter } = await import("./reportGenerator");
    expect(typeof generateChapter).toBe("function");
  });

  it("should export generateQ1Manuscript function", async () => {
    const { generateQ1Manuscript } = await import("./reportGenerator");
    expect(typeof generateQ1Manuscript).toBe("function");
  });

  it("should export getAvailableJournals function", async () => {
    const { getAvailableJournals } = await import("./reportGenerator");
    expect(typeof getAvailableJournals).toBe("function");
  });

  it("should return journals with correct structure", async () => {
    const { getAvailableJournals } = await import("./reportGenerator");
    const journals = getAvailableJournals();
    
    expect(journals.length).toBeGreaterThan(0);
    for (const j of journals) {
      expect(j.key).toBeTruthy();
      expect(j.name).toBeTruthy();
      expect(j.format).toBeTruthy();
      expect(typeof j.wordLimit).toBe("number");
      expect(j.wordLimit).toBeGreaterThan(0);
    }
  });

  it("should include major Q1 journals", async () => {
    const { getAvailableJournals } = await import("./reportGenerator");
    const journals = getAvailableJournals();
    const keys = journals.map(j => j.key);
    
    expect(keys).toContain("nutrients");
    expect(keys).toContain("food_chemistry");
    expect(keys).toContain("frontiers_pharmacology");
  });

  it("should export HTML generation functions", async () => {
    const { generateFiveChapterHTML, generateQ1ManuscriptHTML } = await import("./reportGenerator");
    expect(typeof generateFiveChapterHTML).toBe("function");
    expect(typeof generateQ1ManuscriptHTML).toBe("function");
  });

  it("should generate valid 5-chapter HTML", async () => {
    const { generateFiveChapterHTML } = await import("./reportGenerator");
    
    const chapters = {
      chapter1: { title: "บทนำ", sections: [{ heading: "ความเป็นมา", content: "Test content" }], references: [] },
      chapter2: { title: "เอกสารที่เกี่ยวข้อง", sections: [{ heading: "ทฤษฎี", content: "Test" }], references: [] },
      chapter3: { title: "วิธีดำเนินการวิจัย", sections: [{ heading: "วิธีการ", content: "Test" }], references: [] },
      chapter4: { title: "ผลการวิจัย", sections: [{ heading: "ผล", content: "Test" }], references: [] },
      chapter5: { title: "สรุปและอภิปรายผล", sections: [{ heading: "สรุป", content: "Test" }], references: [] },
    };
    
    const config = {
      language: "th" as const,
      authorName: "ทดสอบ",
      institution: "มหาวิทยาลัยทดสอบ",
    };
    
    const html = generateFiveChapterHTML(chapters, config, "Test Project");
    
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("บทนำ");
    expect(html).toContain("ทดสอบ");
    expect(html).toContain("มหาวิทยาลัยทดสอบ");
    expect(html).toContain("Test content");
  });

  it("should generate valid Q1 manuscript HTML", async () => {
    const { generateQ1ManuscriptHTML } = await import("./reportGenerator");
    
    const manuscript = {
      title: "Test Manuscript",
      abstract: "This is a test abstract",
      keywords: ["test", "manuscript"],
      sections: [
        { heading: "Introduction", content: "Test intro" },
        { heading: "Methods", content: "Test methods" },
      ],
      references: ["[1] Test Reference"],
      aiToolsUsed: ["built_in_llm"],
    };
    
    const config = {
      language: "en" as const,
      authorName: "Test Author",
      institution: "Test University",
      targetJournal: "nutrients_mdpi",
      manuscriptType: "original_research" as const,
    };
    
    const html = generateQ1ManuscriptHTML(manuscript, config, "Nutrients (MDPI)");
    
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("Test Manuscript");
    expect(html).toContain("Test Author");
    expect(html).toContain("Nutrients (MDPI)");
    expect(html).toContain("This is a test abstract");
  });
});

// Test Database schema
describe("Database Schema for AI Integration", () => {
  it("should export aiConnections table", async () => {
    const schema = await import("../drizzle/schema");
    expect(schema.aiConnections).toBeDefined();
  });

  it("should export researchReports table", async () => {
    const schema = await import("../drizzle/schema");
    expect(schema.researchReports).toBeDefined();
  });

  it("should export insert types", async () => {
    const schema = await import("../drizzle/schema");
    // These are type exports, we just verify the tables exist
    expect(schema.aiConnections).toBeDefined();
    expect(schema.researchReports).toBeDefined();
  });
});

// Test DB helpers
describe("Database Helpers for AI Integration", () => {
  it("should export AI connection CRUD functions", async () => {
    const db = await import("./db");
    expect(typeof db.getAiConnectionsByUser).toBe("function");
    expect(typeof db.upsertAiConnection).toBe("function");
    expect(typeof db.deleteAiConnection).toBe("function");
    expect(typeof db.updateAiConnectionTestStatus).toBe("function");
  });

  it("should export research report CRUD functions", async () => {
    const db = await import("./db");
    expect(typeof db.createResearchReport).toBe("function");
    expect(typeof db.getResearchReportsByProject).toBe("function");
    expect(typeof db.getResearchReportsByUser).toBe("function");
    expect(typeof db.getResearchReportById).toBe("function");
    expect(typeof db.updateResearchReport).toBe("function");
    expect(typeof db.deleteResearchReport).toBe("function");
  });
});
