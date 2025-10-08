import { 
  runs, 
  runParticipants, 
  advertisements,
  type Run, 
  type InsertRun,
  type RunParticipant,
  type InsertRunParticipant,
  type Advertisement,
  type InsertAdvertisement
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, sql } from "drizzle-orm";

export interface IStorage {
  getRuns(): Promise<Run[]>;
  getActiveRuns(): Promise<Run[]>;
  getRun(id: number): Promise<Run | undefined>;
  createRun(run: InsertRun): Promise<Run>;
  updateRunStatus(id: number, status: string): Promise<Run | undefined>;
  incrementRunParticipants(id: number): Promise<Run | undefined>;
  
  createRunParticipant(participant: InsertRunParticipant): Promise<RunParticipant>;
  getRunParticipants(runId: number): Promise<RunParticipant[]>;
  
  getAdvertisements(): Promise<Advertisement[]>;
  createAdvertisement(ad: InsertAdvertisement): Promise<Advertisement>;
}

export class DatabaseStorage implements IStorage {
  async getRuns(): Promise<Run[]> {
    return await db.select().from(runs).orderBy(runs.createdAt);
  }

  async getActiveRuns(): Promise<Run[]> {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    const allRuns = await db
      .select()
      .from(runs)
      .where(eq(runs.status, "모집중"))
      .orderBy(runs.date);
    
    return allRuns.filter(run => {
      const runDateTime = new Date(`${run.date}T${run.time}`);
      return runDateTime >= now;
    });
  }

  async getRun(id: number): Promise<Run | undefined> {
    const [run] = await db.select().from(runs).where(eq(runs.id, id));
    return run || undefined;
  }

  async createRun(insertRun: InsertRun): Promise<Run> {
    const [run] = await db
      .insert(runs)
      .values(insertRun)
      .returning();
    return run;
  }

  async updateRunStatus(id: number, status: string): Promise<Run | undefined> {
    const [run] = await db
      .update(runs)
      .set({ status })
      .where(eq(runs.id, id))
      .returning();
    return run || undefined;
  }

  async incrementRunParticipants(id: number): Promise<Run | undefined> {
    const currentRun = await this.getRun(id);
    if (!currentRun) return undefined;
    
    const [run] = await db
      .update(runs)
      .set({ currentParticipants: currentRun.currentParticipants + 1 })
      .where(eq(runs.id, id))
      .returning();
    return run || undefined;
  }

  async createRunParticipant(insertParticipant: InsertRunParticipant): Promise<RunParticipant> {
    const [participant] = await db
      .insert(runParticipants)
      .values(insertParticipant)
      .returning();
    
    await this.incrementRunParticipants(insertParticipant.runId);
    
    return participant;
  }

  async getRunParticipants(runId: number): Promise<RunParticipant[]> {
    return await db
      .select()
      .from(runParticipants)
      .where(eq(runParticipants.runId, runId));
  }

  async getAdvertisements(): Promise<Advertisement[]> {
    return await db.select().from(advertisements).orderBy(advertisements.createdAt);
  }

  async createAdvertisement(insertAd: InsertAdvertisement): Promise<Advertisement> {
    const [ad] = await db
      .insert(advertisements)
      .values(insertAd)
      .returning();
    return ad;
  }
}

export const storage = new DatabaseStorage();
