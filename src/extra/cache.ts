import { redis } from "./redis";

export async function testRedisConnection(): Promise<boolean> {
  if (!redis) {
    console.warn("Redis is not configured");
    return false;
  }

  const key = `connection-test:${Date.now()}`;

  try {
    await redis.set(key, "ok", { ex: 8 });
    const result = await redis.get<string>(key);
    await redis.del(key);

    const connected = result === "ok";
    console.log(connected ? "Redis connected" : "Redis test failed");
    return connected;
  } catch (error) {
    console.error("Redis connection failed:", error);
    return false;
  }
}

export async function getCached<T = unknown>(
  key: string
): Promise<T | null> {
  if (!redis) return null;

  try {
    return await redis.get<T>(key);
  } catch {
    return null;
  }
}

export async function setCached(
  key: string,
  value: unknown,
  seconds: number
): Promise<void> {
  if (!redis) return;

  try {
    await redis.set(key, value, { ex: seconds });
  } catch {
    // Cache errors shouldn't stop the app.
  }
}

export async function removeCached(key: string): Promise<void> {
  if (!redis) return;

  try {
    await redis.del(key);
  } catch {
    // Cache errors shouldn't stop the app.
  }
}