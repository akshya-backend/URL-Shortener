import dotenv from "dotenv";
dotenv.config();

export const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/urlshortener";
export const REDIS_URI = process.env.REDIS_URI || "redis://redis:6379";
export const PORT = process.env.PORT || 5000;
export const REDIS_CLUSTER_NODES = process.env.REDIS_CLUSTER_NODES

