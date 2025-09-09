import zookeeper from "node-zookeeper-client";
import { ZK_HOST } from "../config.js";

let zkClient = null;

/**
 * Connect to ZooKeeper with auto-retry on disconnect
 */
export function connectZk() {
  return new Promise((resolve, reject) => {
    zkClient = zookeeper.createClient(ZK_HOST, {
      sessionTimeout: 5000,
      spinDelay: 1000,   // retry every 1s
      retries: 5         // number of retries
    });

    zkClient.once("connected", () => {
      console.log("[ZooKeeper] Connected");
      resolve(zkClient);
    });

    zkClient.on("disconnected", () => {
      console.error("[ZooKeeper] Disconnected! Retrying...");
      // Try reconnect
      zkClient.connect();
    });

    zkClient.on("expired", () => {
      console.error("[ZooKeeper] Session expired. Reconnecting...");
      zkClient = zookeeper.createClient(ZK_HOST, { sessionTimeout: 5000 });
      zkClient.connect();
    });

    zkClient.on("error", (err) => {
      console.error("[ZooKeeper] Error:", err);
    });

    zkClient.connect();
  });
}

export function getZkClient() {
  if (!zkClient) {
    throw new Error("ZooKeeper client not initialized!");
  }
  return zkClient;
}
