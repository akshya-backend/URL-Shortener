import cluster from "cluster";
import os from "os";
import express from "express";
import mongoose from "mongoose";
import { PORT, MONGO_URI } from "./config.js";
import redirectRouter from "./routes/redirect.js";


  // Worker process
  const app = express();

  async function start() {
    try {
      await mongoose.connect(MONGO_URI);
      console.log(`[MongoDB] Connected)`);

      app.use("/api/", redirectRouter);

      app.listen(PORT, () => {
        console.log(`[Read-Service] running on port ${PORT}`);
      });
    } catch (err) {
      console.error(` Startup error:`, err);
      process.exit(1);
    }
  }

  start();

