import { createClient } from "redis";

export const redis = createClient({
  url: process.env.REDIS_URL,
  socket: {
    connectTimeout: 10000,
    reconnectStrategy: (retries) => {
      if (retries > 5) {
        return new Error("Redis connection failed after 5 retries");
      }

      return Math.min(retries * 1000, 5000);
    },
  },
});

redis.on("connect", () => {
  console.log("Redis connecting...");
});

redis.on("ready", () => {
  console.log("Redis is ready!");
});

redis.on("reconnecting", () => {
  console.log("Redis reconnecting...");
});

redis.on("error", (error) => {
  console.error("Redis error:", error);
});

export const redisConnect = async () => {
  if (!redis.isOpen) {
    await redis.connect();
  }
};
