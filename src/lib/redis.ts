import { Redis } from "@upstash/redis";
import CryptoJS from "crypto-js";

function getRedisClient(): Redis | null {
  const url = process.env.REDIS_URL;
  const token = process.env.REDIS_TOKEN;

  if (!url || !token || !url.startsWith("https")) {
    return null;
  }

  return new Redis({ url, token });
}

let redis: Redis | null = null;

function getRedis(): Redis | null {
  if (redis === null) {
    redis = getRedisClient();
  }
  return redis;
}

export async function checkRateLimit(ip: string, maxRequests: number = 1): Promise<{
  allowed: boolean;
  remaining: number;
}> {
  const client = getRedis();
  if (!client) {
    return { allowed: true, remaining: 99 };
  }

  const key = `rate:${ip}`;
  const current = await client.get<number>(key);

  if (current === null) {
    await client.set(key, 1, { ex: 86400 });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (current >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  await client.incr(key);
  return { allowed: true, remaining: maxRequests - 1 - current };
}

export function generateCacheKey(
  resumeText: string,
  jobDescription: string
): string {
  const hash = CryptoJS.SHA256(resumeText + jobDescription).toString();
  return `cache:${hash}`;
}

export async function getCachedResult(key: string): Promise<string | null> {
  const client = getRedis();
  if (!client) return null;

  const cached = await client.get<string>(key);
  return cached;
}

export async function setCachedResult(
  key: string,
  value: string
): Promise<void> {
  const client = getRedis();
  if (!client) return;

  await client.set(key, value, { ex: 86400 });
}
