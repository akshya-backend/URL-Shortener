import express from "express";
import { encodeBase62 } from "../utils/encode.js";
import urlModel from "../models/urlModel.js";

let snowflakeInstance = null;
export function setSnowflake(sf) {
  snowflakeInstance = sf;
}

const router = express.Router();

router.post("/shorten", async (req, res) => {
  try {
    const { url } = req.body;
    console.log("Received URL to shorten:", url);
    
    if (!url) return res.status(400).json({ error: "Missing URL" });

    const id = snowflakeInstance.nextId();
    const code = encodeBase62(id);
  console.log("Generated code:", code,id);
  
    const doc = await urlModel.create({ 
      short: code, 
      long: url, 
      custom: false, 
      click: 0
     });

    res.json({ shortUrl: `http://localhost/r/${code}` });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
