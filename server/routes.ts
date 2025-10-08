import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRunSchema, insertRunParticipantSchema, insertAdvertisementSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/runs", async (req, res) => {
    try {
      const runs = await storage.getActiveRuns();
      res.json(runs);
    } catch (error: any) {
      console.error("Error fetching runs:", error);
      res.status(500).json({ error: "Failed to fetch runs" });
    }
  });

  app.get("/api/runs/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const run = await storage.getRun(id);
      if (!run) {
        return res.status(404).json({ error: "Run not found" });
      }
      res.json(run);
    } catch (error: any) {
      console.error("Error fetching run:", error);
      res.status(500).json({ error: "Failed to fetch run" });
    }
  });

  app.post("/api/runs", async (req, res) => {
    try {
      const result = insertRunSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }
      
      const run = await storage.createRun(result.data);
      res.status(201).json(run);
    } catch (error: any) {
      console.error("Error creating run:", error);
      res.status(500).json({ error: "Failed to create run" });
    }
  });

  app.post("/api/runs/:id/participants", async (req, res) => {
    try {
      const runId = parseInt(req.params.id);
      const run = await storage.getRun(runId);
      
      if (!run) {
        return res.status(404).json({ error: "Run not found" });
      }

      if (run.currentParticipants >= run.maxParticipants) {
        return res.status(400).json({ error: "Run is full" });
      }

      const result = insertRunParticipantSchema.safeParse({
        ...req.body,
        runId
      });
      
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }

      const participant = await storage.createRunParticipant(result.data);
      
      res.status(201).json({
        participant,
        chatLink: run.chatLink
      });
    } catch (error: any) {
      console.error("Error creating participant:", error);
      res.status(500).json({ error: "Failed to join run" });
    }
  });

  app.post("/api/advertisements", async (req, res) => {
    try {
      const result = insertAdvertisementSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: fromError(result.error).toString() });
      }

      const ad = await storage.createAdvertisement(result.data);
      res.status(201).json(ad);
    } catch (error: any) {
      console.error("Error creating advertisement:", error);
      res.status(500).json({ error: "Failed to create advertisement" });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    
    if (username === "admin" && password === "123456") {
      res.json({ success: true });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.get("/api/admin/runs", async (req, res) => {
    try {
      const runs = await storage.getRuns();
      res.json(runs);
    } catch (error: any) {
      console.error("Error fetching all runs:", error);
      res.status(500).json({ error: "Failed to fetch runs" });
    }
  });

  app.patch("/api/admin/runs/:id/status", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status } = req.body;
      
      const run = await storage.updateRunStatus(id, status);
      if (!run) {
        return res.status(404).json({ error: "Run not found" });
      }
      
      res.json(run);
    } catch (error: any) {
      console.error("Error updating run status:", error);
      res.status(500).json({ error: "Failed to update run status" });
    }
  });

  app.get("/api/admin/advertisements", async (req, res) => {
    try {
      const ads = await storage.getAdvertisements();
      res.json(ads);
    } catch (error: any) {
      console.error("Error fetching advertisements:", error);
      res.status(500).json({ error: "Failed to fetch advertisements" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
