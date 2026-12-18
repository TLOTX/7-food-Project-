// import Redis from "ioredis";
// import { env } from "../config/env"

// export const redis = env.REDIS_URL ? new Redis(env.REDIS_URL, {
//     maxRetriesPerRequest:1,
//     commandTimeout:3000
// }): null

// redis?.on('error', (error) => console.warn('Redis problem:', error.message))

import { Redis } from "@upstash/redis";
import { env } from "../config/env";

export const redis =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: env.UPSTASH_REDIS_REST_URL,
        token: env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;