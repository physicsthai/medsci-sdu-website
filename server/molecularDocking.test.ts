import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the LLM module
vi.mock("./_core/llm", () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    choices: [{
      message: {
        content: JSON.stringify({
          dockingResults: [
            {
              compound: "Melatonin",
              targetProtein: "MT1 Receptor",
              bindingAffinity: -8.5,
              bindingInteractions: ["Hydrogen bond", "Hydrophobic"],
              predictedBioactivity: "High",
              confidence: 0.85
            }
          ],
          topPerformers: ["Melatonin"],
          analysis: "Melatonin shows strong binding affinity to MT1 receptor"
        })
      }
    }]
  })
}));

// Mock the db module
vi.mock("./db", () => ({
  getProjectById: vi.fn().mockResolvedValue({
    id: 1,
    name: "Test Project",
    userId: 1
  }),
  getAiScreeningPhase: vi.fn().mockResolvedValue({
    selectedCompounds: ["Melatonin", "Valerian", "GABA"]
  }),
  updateAiScreeningPhase: vi.fn().mockResolvedValue(undefined)
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("aiScreening.runMolecularDocking", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should run molecular docking with provided compounds", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.aiScreening.runMolecularDocking({
      projectId: 1,
      selectedCompounds: ["Melatonin", "Valerian"]
    });

    expect(result).toBeDefined();
    expect(result.dockingResults).toBeDefined();
    expect(Array.isArray(result.dockingResults)).toBe(true);
  });

  it("should fetch compounds from Virtual Screening when not provided", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.aiScreening.runMolecularDocking({
      projectId: 1,
      selectedCompounds: []
    });

    expect(result).toBeDefined();
    expect(result.dockingResults).toBeDefined();
  });

  it("should return docking results with required fields", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.aiScreening.runMolecularDocking({
      projectId: 1,
      selectedCompounds: ["Melatonin"]
    });

    expect(result.dockingResults[0]).toHaveProperty("compound");
    expect(result.dockingResults[0]).toHaveProperty("targetProtein");
    expect(result.dockingResults[0]).toHaveProperty("bindingAffinity");
    expect(result.dockingResults[0]).toHaveProperty("bindingInteractions");
    expect(result.dockingResults[0]).toHaveProperty("predictedBioactivity");
    expect(result.dockingResults[0]).toHaveProperty("confidence");
  });
});
