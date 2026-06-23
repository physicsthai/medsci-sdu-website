import { describe, it, expect } from "vitest";

// Test that the industrial-grade upgrade is properly structured
describe("Industrial-Grade AI Prompt Upgrade", () => {
  it("should have research-grade system prompts with specific tools and databases", async () => {
    const routersContent = await import("fs").then(fs => 
      fs.readFileSync("./server/routers.ts", "utf-8")
    );
    
    // Check Virtual Screening prompt includes specific databases
    expect(routersContent).toContain("PubChem");
    expect(routersContent).toContain("TCMSP");
    expect(routersContent).toContain("BATMAN-TCM");
    expect(routersContent).toContain("SwissTargetPrediction");
    expect(routersContent).toContain("AlphaFold");
    
    // Check Molecular Docking prompt includes AutoDock Vina methodology
    expect(routersContent).toContain("AutoDock Vina");
    expect(routersContent).toContain("kcal/mol");
    expect(routersContent).toContain("PDB ID");
    
    // Check Network Pharmacology prompt includes STRING and Cytoscape
    expect(routersContent).toContain("STRING");
    expect(routersContent).toContain("Cytoscape");
    expect(routersContent).toContain("GO/KEGG");
    expect(routersContent).toContain("CytoHubba");
    
    // Check QSAR prompt includes ProTox-3.0 and pkCSM
    expect(routersContent).toContain("ProTox-3.0");
    expect(routersContent).toContain("pkCSM");
    expect(routersContent).toContain("ADMETsar");
    expect(routersContent).toContain("GHS");
    
    // Check ADMET prompt includes SwissADME
    expect(routersContent).toContain("SwissADME");
    expect(routersContent).toContain("Caco-2");
    expect(routersContent).toContain("CYP450");
    
    // Check Bioavailability prompt includes nano-delivery systems
    expect(routersContent).toContain("liposomal");
    expect(routersContent).toContain("SNEDDS");
    expect(routersContent).toContain("Phytosome");
    expect(routersContent).toContain("ICH Q1A");
    
    // Check Literature Search prompt includes PRISMA and GRADE
    expect(routersContent).toContain("PRISMA");
    expect(routersContent).toContain("GRADE");
    expect(routersContent).toContain("Cochrane");
    
    // Check Digital Twin prompt includes PBPK
    expect(routersContent).toContain("PBPK");
    expect(routersContent).toContain("Monte Carlo");
    expect(routersContent).toContain("Simcyp");
    
    // Check Regulatory prompt includes Thai FDA specifics
    expect(routersContent).toContain("DSHEA");
    expect(routersContent).toContain("EFSA");
    expect(routersContent).toContain("GRAS");
    
    // Check Launch prompt includes Q1 publication strategy
    expect(routersContent).toContain("Q1 Journal");
    expect(routersContent).toContain("IMRAD");
    expect(routersContent).toContain("Impact Factor");
  });

  it("should have Evidence Level classifications in prompts", async () => {
    const routersContent = await import("fs").then(fs => 
      fs.readFileSync("./server/routers.ts", "utf-8")
    );
    
    // Check Evidence Level references
    expect(routersContent).toContain("In Silico Level 1");
    expect(routersContent).toContain("In Silico Level 2");
    expect(routersContent).toContain("In Silico Level 3");
  });

  it("should have industrial-grade methodology references", async () => {
    const routersContent = await import("fs").then(fs => 
      fs.readFileSync("./server/routers.ts", "utf-8")
    );
    
    // Check for industrial methodology terms
    expect(routersContent).toContain("industrial-grade");
    expect(routersContent).toContain("senior");
    expect(routersContent).toContain("research-grade");
    
    // Check for quantitative thresholds
    expect(routersContent).toContain("-7.0 kcal/mol");
    expect(routersContent).toContain("confidence > 0.7");
    expect(routersContent).toContain("FDR < 0.05");
  });
});

describe("New Components Exist", () => {
  it("should have ToolsDirectory component", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/components/ToolsDirectory.tsx")).toBe(true);
  });

  it("should have EvidenceLevelTracker component", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/components/EvidenceLevelTracker.tsx")).toBe(true);
  });

  it("should have ResearchWorkflow component", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/components/ResearchWorkflow.tsx")).toBe(true);
  });

  it("should have PhaseToolLinks component", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/components/PhaseToolLinks.tsx")).toBe(true);
  });

  it("should have MethodologyInfo component", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/components/MethodologyInfo.tsx")).toBe(true);
  });

  it("should have ToolsPage", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/pages/ToolsPage.tsx")).toBe(true);
  });

  it("should have ResearchWorkflowPage", async () => {
    const fs = await import("fs");
    expect(fs.existsSync("./client/src/pages/ResearchWorkflowPage.tsx")).toBe(true);
  });
});

describe("Routes are registered", () => {
  it("should have tools and research-workflow routes in App.tsx", async () => {
    const appContent = await import("fs").then(fs => 
      fs.readFileSync("./client/src/App.tsx", "utf-8")
    );
    
    expect(appContent).toContain("/tools");
    expect(appContent).toContain("/research-workflow");
    expect(appContent).toContain("ToolsPage");
    expect(appContent).toContain("ResearchWorkflowPage");
  });
});
