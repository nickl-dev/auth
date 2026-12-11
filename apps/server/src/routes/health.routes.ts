import { Router } from "express";
import { checkDatabaseConnection } from "../repositories/health.repository";
import { db } from "../db";
import { users } from "../db/schema";

const router = Router();

router.get("/", async (req, res) => {
  try {
    await checkDatabaseConnection();
    res.status(200).json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(500).json({
      status: "error",
      database: "unavailable"
    });
  }
});

router.get("/keep-alive", async (req, res) => {
  try {
    if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    await db.select().from(users).limit(1);
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ error: "Server error occured" });
  }
});

export default router;
