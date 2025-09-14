import dotenv from "dotenv";
dotenv.config();

export const ZK_HOST = process.env.ZK_HOST || "zookeeper:2181"; 
export const MONGO_URI = process.env.MONGO_URI || "mongodb://mongo:27017/urlshortener";
export const REDIS_URI = process.env.REDIS_URI || "redis://redis:6379";
export const PORT = process.env.PORT || 4000;
 export const JWT_ACCESS_SECRET='replace_with_random_string'
 export const JWT_REFRESH_SECRET='replace_with_random_string'
 export const ACCESS_TOKEN_EXP='15m'
export const REFRESH_TOKEN_EXP='7d'
