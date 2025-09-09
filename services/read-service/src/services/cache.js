import Redis from "ioredis";
import { REDIS_URI, REDIS_CLUSTER_NODES } from "../config.js";

let redis;

// If you want to use cluster
if (REDIS_CLUSTER_NODES) {
  // Example: REDIS_CLUSTER_NODES = "127.0.0.1:7000,127.0.0.1:7001,127.0.0.1:7002"
  const nodes = REDIS_CLUSTER_NODES.split(",").map((node) => {
    const [host, port] = node.split(":");
    return { host, port: Number(port) };
  });

  redis = new Redis.Cluster(nodes, {
    redisOptions: {
      password: process.env.REDIS_PASSWORD || undefined,
    },
  });
} else {
  // Fallback to single node
  redis = new Redis(REDIS_URI);
}

redis.on("connect", () => console.log("[Redis] Connected"));
redis.on("error", (err) => console.error("[Redis] Error:", err));

export async function getCache(key) {
  return redis.get(key);
}

export async function setCache(key, value, ttl = 86400) {
  return redis.set(key, value, "EX", ttl); // default 24h TTL
}

export default redis;
