import { createHmac, randomBytes } from "node:crypto";
import { isIP } from "node:net";

const windowSeconds = 600;
const maxRequests = 5;
const memorySecret = randomBytes(32);
const buckets = new Map<string, { count: number; reset: number }>();

function clientKey(request: Request, secret: string | Buffer) {
  // Trust only the platform header, never an arbitrary client-supplied chain.
  const forwarded =
    process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  const ip = forwarded?.split(",")[0]?.trim();
  return createHmac("sha256", secret)
    .update(ip && isIP(ip) ? ip : "local")
    .digest("hex");
}

function checkLocal(key: string) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (bucket && bucket.reset > now) {
    bucket.count++;
    return bucket.count <= maxRequests;
  }
  if (buckets.size >= 10000) {
    for (const [id, entry] of buckets) if (entry.reset <= now) buckets.delete(id);
    if (buckets.size >= 10000) return false;
  }
  buckets.set(key, { count: 1, reset: now + windowSeconds * 1000 });
  return true;
}

// INCR and expiry must run together, even under concurrent serverless invocations.
const increment = `local n=redis.call('INCR',KEYS[1])
if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end
return n`;

export async function allowRequest(request: Request, kind: string) {
  const {
    UPSTASH_REDIS_REST_URL: url,
    UPSTASH_REDIS_REST_TOKEN: token,
    RATE_LIMIT_SECRET: secret,
  } = process.env;
  const key = `forms:${kind}:${clientKey(request, secret || memorySecret)}`;
  if (!url && !token && !secret) return checkLocal(key);
  if (!url?.startsWith("https://") || !token || !secret)
    throw Error("Rate limit configuration incomplete");
  const response = await fetch(url, {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(3000),
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(["EVAL", increment, 1, key, windowSeconds]),
  });
  const result = (await response.json()).result;
  if (!response.ok || !Number.isSafeInteger(result) || result < 1)
    throw Error("Rate limit unavailable");
  return result <= maxRequests;
}
export const retryAfter = String(windowSeconds);
