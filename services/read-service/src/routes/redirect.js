import express from "express";
import Url from "../models/urlModel.js";
import { getCache, setCache } from "../services/cache.js";

const router = express.Router();

/**
 * GET /r/:code → Redirects to original URL
 */
router.get("/r/:code", async (req, res) => {
  try {
    const { code } = req.params;

    // 1. Check cache
    const cachedUrl = await getCache(code);
    if (cachedUrl) {
      console.log(`[Cache HIT] ${code} → ${cachedUrl}`);
      return res.redirect(cachedUrl);
    }

    // 2. Fallback to Mongo
    const record = await Url.findOne({ short:code });
    if (!record) {
      return res.status(404).json({ error: "URL not found" });
    }

    // 3. Store in cache for next time
    await setCache(code, record.long);

    return res.redirect(301,record.long);
  } catch (err) {
    console.error("Redirect error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
