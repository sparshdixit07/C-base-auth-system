import { Router } from "express";
import { checkDb } from "../db.js";

export const healthRouter = Router();

healthRouter.get("/", async (_req, res) => {
  const database = await checkDb();
  res.status(database ? 200 : 503).json({
    status: database ? "ok" : "degraded",
    database: database ? "connected" : "unreachable",
    timestamp: new Date().toISOString(),
  });
});
