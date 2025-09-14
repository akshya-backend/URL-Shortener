import cluster from "cluster";
import os from "os";
import express from "express";
import mongoose from "mongoose";
import { connectZk } from "./zk/zkClient.js";
import { registerWorker } from "./zk/registerWorker.js";
import { PORT, MONGO_URI } from "./config.js";
import Snowflake from "./snowflake/snowflake.js";
import shortenRouter, { setSnowflake } from "./routes/shorten.js";
import Auth from "./middlewares/refresh_Auth.js";


  // Worker process
  const app = express();
  app.use(express.json());
  app.set("trust proxy", 1); 

  async function start() {
    try {
      await mongoose.connect(MONGO_URI);
      console.log(`[MongoDB] Connected`);

      await connectZk();
      const workerId = await registerWorker();
      const snowflake = new Snowflake(workerId);
      setSnowflake(snowflake);
      app.use(Auth)
      app.use("/api/write", shortenRouter);

      app.listen(PORT, () => {
        console.log(`[Write-Service]  running on port ${PORT}`);
      });
    } catch (err) {
      console.error(`[Worker Startup error:`, err);
      process.exit(1);
    }
  }

  start();

