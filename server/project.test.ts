import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock database functions
vi.mock("./db", () => ({
  getProjectsByUser: vi.fn(),
  getProjectById: vi.fn(),
  createProject: vi.fn(),
  updateProject: vi.fn(),
  deleteProject: vi.fn(),
  getAllPhasesForProject: vi.fn(),
  logActivity: vi.fn(),
}));

import * as db from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user-123",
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

describe("project router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("project.list", () => {
    it("returns list of projects for authenticated user", async () => {
      const mockProjects = [
        { id: 1, name: "Project 1", userId: 1, status: "draft" },
        { id: 2, name: "Project 2", userId: 1, status: "in_progress" },
      ];
      
      vi.mocked(db.getProjectsByUser).mockResolvedValue(mockProjects as any);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.project.list();
      
      expect(result).toEqual(mockProjects);
      expect(db.getProjectsByUser).toHaveBeenCalledWith(1);
    });
  });

  describe("project.get", () => {
    it("returns project with phases for valid project id", async () => {
      const mockProject = { id: 1, name: "Test Project", userId: 1 };
      const mockPhases = {
        ideaGeneration: { id: 1, projectId: 1 },
        aiScreening: { id: 2, projectId: 1 },
      };
      
      vi.mocked(db.getProjectById).mockResolvedValue(mockProject as any);
      vi.mocked(db.getAllPhasesForProject).mockResolvedValue(mockPhases as any);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.project.get({ id: 1 });
      
      expect(result.project).toEqual(mockProject);
      expect(result.phases).toEqual(mockPhases);
    });

    it("throws NOT_FOUND for non-existent project", async () => {
      vi.mocked(db.getProjectById).mockResolvedValue(undefined);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(caller.project.get({ id: 999 })).rejects.toThrow("Project not found");
    });
  });

  describe("project.create", () => {
    it("creates a new project and returns id", async () => {
      vi.mocked(db.createProject).mockResolvedValue(1);
      vi.mocked(db.logActivity).mockResolvedValue(undefined);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.project.create({
        name: "New Supplement Project",
        description: "A test project",
      });
      
      expect(result.id).toBe(1);
      expect(db.createProject).toHaveBeenCalledWith({
        userId: 1,
        name: "New Supplement Project",
        description: "A test project",
        targetLaunchDate: null,
      });
    });
  });

  describe("project.update", () => {
    it("updates project successfully", async () => {
      const mockProject = { id: 1, name: "Test Project", userId: 1 };
      vi.mocked(db.getProjectById).mockResolvedValue(mockProject as any);
      vi.mocked(db.updateProject).mockResolvedValue(undefined);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.project.update({
        id: 1,
        name: "Updated Project Name",
        status: "in_progress",
      });
      
      expect(result.success).toBe(true);
      expect(db.updateProject).toHaveBeenCalled();
    });

    it("throws NOT_FOUND when updating non-existent project", async () => {
      vi.mocked(db.getProjectById).mockResolvedValue(undefined);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      await expect(
        caller.project.update({ id: 999, name: "Test" })
      ).rejects.toThrow("Project not found");
    });
  });

  describe("project.delete", () => {
    it("deletes project successfully", async () => {
      vi.mocked(db.deleteProject).mockResolvedValue(undefined);
      
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);
      
      const result = await caller.project.delete({ id: 1 });
      
      expect(result.success).toBe(true);
      // deleteProject is called with (id, userId)
      expect(db.deleteProject).toHaveBeenCalledWith(1, 1);
    });
  });
});
