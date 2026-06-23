import { eq, desc, and, like, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import Database from "better-sqlite3";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  InsertUser, users, 
  projects, InsertProject, Project,
  ideaGenerationPhase, InsertIdeaGenerationPhase,
  aiScreeningPhase, InsertAiScreeningPhase,
  safetyAssessmentPhase, InsertSafetyAssessmentPhase,
  optimizationPhase, InsertOptimizationPhase,
  substantiationPhase, InsertSubstantiationPhase,
  regulatoryCheckPhase, InsertRegulatoryCheckPhase,
  launchPhase, InsertLaunchPhase,
  projectDocuments, InsertProjectDocument,
  projectActivityLog, InsertProjectActivityLog,
  aiConnections, InsertAiConnection,
  researchReports, InsertResearchReport
} from "../drizzle/schema";
import * as schema from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

/**
 * Resolve the SQLite file path from DATABASE_URL.
 * Accepts plain paths ("./nutraforge.db"), "file:" URLs ("file:./nutraforge.db"),
 * or falls back to a sensible local default.
 */
function resolveSqlitePath(): string {
  const raw = (process.env.DATABASE_URL ?? "").trim();
  let filePath = raw.replace(/^file:/i, "").trim();
  if (!filePath || filePath === ":memory:") {
    return filePath === ":memory:" ? ":memory:" : resolve(process.cwd(), "data", "nutraforge.db");
  }
  return resolve(process.cwd(), filePath);
}

export async function getDb() {
  if (!_db) {
    try {
      const filePath = resolveSqlitePath();
      if (filePath !== ":memory:") {
        const dir = dirname(filePath);
        if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
      }
      const sqlite = new Database(filePath);
      sqlite.pragma("journal_mode = WAL");
      sqlite.pragma("foreign_keys = ON");
      _db = drizzle(sqlite, { schema });

      // Auto-apply migrations so the app works out of the box.
      const migrationsFolder = resolve(process.cwd(), "drizzle");
      try {
        migrate(_db, { migrationsFolder });
      } catch (migrateError) {
        console.warn("[Database] Migration step skipped/failed:", migrateError);
      }
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ USER OPERATIONS ============

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onConflictDoUpdate({
      target: users.openId,
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ PROJECT OPERATIONS ============

export async function createProject(data: InsertProject) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(projects).values(data).returning({ id: projects.id });
  const insertId = result[0].id;

  // Create empty phase records
  await db.insert(ideaGenerationPhase).values({ projectId: insertId, productCategory: "other" });
  await db.insert(aiScreeningPhase).values({ projectId: insertId });
  await db.insert(safetyAssessmentPhase).values({ projectId: insertId });
  await db.insert(optimizationPhase).values({ projectId: insertId });
  await db.insert(substantiationPhase).values({ projectId: insertId });
  await db.insert(regulatoryCheckPhase).values({ projectId: insertId });
  await db.insert(launchPhase).values({ projectId: insertId });
  
  return insertId;
}

export async function getProjectById(projectId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))
    .limit(1);
  
  return result[0] || null;
}

export async function getProjectsByUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(projects)
    .where(eq(projects.userId, userId))
    .orderBy(desc(projects.updatedAt));
}

export async function updateProject(projectId: number, userId: number, data: Partial<InsertProject>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(projects)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)));
}

export async function deleteProject(projectId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Delete all related phase data
  await db.delete(ideaGenerationPhase).where(eq(ideaGenerationPhase.projectId, projectId));
  await db.delete(aiScreeningPhase).where(eq(aiScreeningPhase.projectId, projectId));
  await db.delete(safetyAssessmentPhase).where(eq(safetyAssessmentPhase.projectId, projectId));
  await db.delete(optimizationPhase).where(eq(optimizationPhase.projectId, projectId));
  await db.delete(substantiationPhase).where(eq(substantiationPhase.projectId, projectId));
  await db.delete(regulatoryCheckPhase).where(eq(regulatoryCheckPhase.projectId, projectId));
  await db.delete(launchPhase).where(eq(launchPhase.projectId, projectId));
  await db.delete(projectDocuments).where(eq(projectDocuments.projectId, projectId));
  await db.delete(projectActivityLog).where(eq(projectActivityLog.projectId, projectId));
  
  // Delete project
  await db.delete(projects).where(and(eq(projects.id, projectId), eq(projects.userId, userId)));
}

// ============ PHASE OPERATIONS ============

export async function getIdeaGenerationPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(ideaGenerationPhase)
    .where(eq(ideaGenerationPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateIdeaGenerationPhase(projectId: number, data: Partial<InsertIdeaGenerationPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(ideaGenerationPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(ideaGenerationPhase.projectId, projectId));
}

export async function getAiScreeningPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(aiScreeningPhase)
    .where(eq(aiScreeningPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateAiScreeningPhase(projectId: number, data: Partial<InsertAiScreeningPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(aiScreeningPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(aiScreeningPhase.projectId, projectId));
}

export async function getSafetyAssessmentPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(safetyAssessmentPhase)
    .where(eq(safetyAssessmentPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateSafetyAssessmentPhase(projectId: number, data: Partial<InsertSafetyAssessmentPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(safetyAssessmentPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(safetyAssessmentPhase.projectId, projectId));
}

export async function getOptimizationPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(optimizationPhase)
    .where(eq(optimizationPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateOptimizationPhase(projectId: number, data: Partial<InsertOptimizationPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(optimizationPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(optimizationPhase.projectId, projectId));
}

export async function getSubstantiationPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(substantiationPhase)
    .where(eq(substantiationPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateSubstantiationPhase(projectId: number, data: Partial<InsertSubstantiationPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(substantiationPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(substantiationPhase.projectId, projectId));
}

export async function getRegulatoryCheckPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(regulatoryCheckPhase)
    .where(eq(regulatoryCheckPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateRegulatoryCheckPhase(projectId: number, data: Partial<InsertRegulatoryCheckPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(regulatoryCheckPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(regulatoryCheckPhase.projectId, projectId));
}

export async function getLaunchPhase(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(launchPhase)
    .where(eq(launchPhase.projectId, projectId))
    .limit(1);
  
  return result[0] || null;
}

export async function updateLaunchPhase(projectId: number, data: Partial<InsertLaunchPhase>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(launchPhase)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(launchPhase.projectId, projectId));
}

// ============ DOCUMENT OPERATIONS ============

export async function createDocument(data: InsertProjectDocument) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(projectDocuments).values(data).returning({ id: projectDocuments.id });
  return result[0].id;
}

export async function getDocumentsByProject(projectId: number, phase?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  if (phase) {
    return db.select().from(projectDocuments)
      .where(and(
        eq(projectDocuments.projectId, projectId),
        eq(projectDocuments.phase, phase as any)
      ))
      .orderBy(desc(projectDocuments.createdAt));
  }
  
  return db.select().from(projectDocuments)
    .where(eq(projectDocuments.projectId, projectId))
    .orderBy(desc(projectDocuments.createdAt));
}

export async function deleteDocument(documentId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(projectDocuments)
    .where(and(
      eq(projectDocuments.id, documentId),
      eq(projectDocuments.uploadedBy, userId)
    ));
}

// ============ ACTIVITY LOG OPERATIONS ============

export async function logActivity(data: InsertProjectActivityLog) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(projectActivityLog).values(data);
}

export async function getProjectActivities(projectId: number, limit = 50) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(projectActivityLog)
    .where(eq(projectActivityLog.projectId, projectId))
    .orderBy(desc(projectActivityLog.createdAt))
    .limit(limit);
}

// ============ DASHBOARD STATS ============

export async function getDashboardStats(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const allProjects = await db.select().from(projects)
    .where(eq(projects.userId, userId));
  
  const stats = {
    total: allProjects.length,
    draft: allProjects.filter(p => p.status === "draft").length,
    inProgress: allProjects.filter(p => p.status === "in_progress").length,
    completed: allProjects.filter(p => p.status === "completed").length,
    onHold: allProjects.filter(p => p.status === "on_hold").length,
    byPhase: {
      idea_generation: allProjects.filter(p => p.currentPhase === "idea_generation").length,
      ai_screening: allProjects.filter(p => p.currentPhase === "ai_screening").length,
      safety_assessment: allProjects.filter(p => p.currentPhase === "safety_assessment").length,
      optimization: allProjects.filter(p => p.currentPhase === "optimization").length,
      substantiation: allProjects.filter(p => p.currentPhase === "substantiation").length,
      regulatory_check: allProjects.filter(p => p.currentPhase === "regulatory_check").length,
      launch: allProjects.filter(p => p.currentPhase === "launch").length,
    }
  };
  
  return stats;
}

// ============ AI CONNECTION OPERATIONS ============

export async function getAiConnectionsByUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(aiConnections).where(eq(aiConnections.userId, userId));
}

export async function upsertAiConnection(userId: number, data: Partial<InsertAiConnection> & { toolName: string }) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await db.select().from(aiConnections)
    .where(and(eq(aiConnections.userId, userId), eq(aiConnections.toolName, data.toolName as any)))
    .limit(1);
  
  if (existing.length > 0) {
    await db.update(aiConnections)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(aiConnections.id, existing[0].id));
    return existing[0].id;
  } else {
    const result = await db.insert(aiConnections).values({ userId, ...data } as any).returning({ id: aiConnections.id });
    return result[0].id;
  }
}

export async function deleteAiConnection(id: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(aiConnections).where(and(eq(aiConnections.id, id), eq(aiConnections.userId, userId)));
}

export async function updateAiConnectionTestStatus(id: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(aiConnections).set({ testStatus: status, lastTestedAt: new Date() }).where(eq(aiConnections.id, id));
}

// ============ RESEARCH REPORT OPERATIONS ============

export async function createResearchReport(data: InsertResearchReport) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(researchReports).values(data).returning({ id: researchReports.id });
  return result[0].id;
}

export async function getResearchReportsByProject(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(researchReports)
    .where(eq(researchReports.projectId, projectId))
    .orderBy(desc(researchReports.updatedAt));
}

export async function getResearchReportsByUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return db.select().from(researchReports)
    .where(eq(researchReports.userId, userId))
    .orderBy(desc(researchReports.updatedAt));
}

export async function getResearchReportById(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.select().from(researchReports).where(eq(researchReports.id, id)).limit(1);
  return result[0] || null;
}

export async function updateResearchReport(id: number, data: Partial<InsertResearchReport>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(researchReports).set({ ...data, updatedAt: new Date() }).where(eq(researchReports.id, id));
}

export async function deleteResearchReport(id: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(researchReports).where(and(eq(researchReports.id, id), eq(researchReports.userId, userId)));
}

// ============ GET ALL PHASES FOR PROJECT ============

export async function getAllPhasesForProject(projectId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const [idea, screening, safety, optimization, substantiation, regulatory, launch] = await Promise.all([
    getIdeaGenerationPhase(projectId),
    getAiScreeningPhase(projectId),
    getSafetyAssessmentPhase(projectId),
    getOptimizationPhase(projectId),
    getSubstantiationPhase(projectId),
    getRegulatoryCheckPhase(projectId),
    getLaunchPhase(projectId),
  ]);
  
  return {
    ideaGeneration: idea,
    aiScreening: screening,
    safetyAssessment: safety,
    optimization: optimization,
    substantiation: substantiation,
    regulatoryCheck: regulatory,
    launch: launch,
  };
}
