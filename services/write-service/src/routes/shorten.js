import express from "express";
import { encodeBase62 } from "../utils/encode.js";
import Url from "../models/urlModel.js";

let snowflakeInstance = null;
export function setSnowflake(sf) {
  snowflakeInstance = sf; 
}

const router = express.Router();

router.post("/shorten", async (req, res) => {
  try {
    const { originalUrl: url } = req.body;
    console.log("Received URL to shorten:", url);
    
    if (!url) return res.status(400).json({ error: "Missing URL" });

    const id = snowflakeInstance.nextId();
    const code = encodeBase62(id);
  
    const doc = await Url.create({ 
       shortId: code, 
       originalUrl: url, 
       createdBy: req.user._id
     });
     if (!doc) {
      return res.status(500).json({ error: "Internal Server Error" });
     }
      const urlHistory= await Url.find({ createdBy: req.user._id });

    res.json({ success: true, url:doc , count: urlHistory.length, history: urlHistory});
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
