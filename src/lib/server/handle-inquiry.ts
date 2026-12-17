import { contactSchema, membershipSchema, type InquiryKind } from "@/lib/validation";
import { allowRequest, retryAfter } from "./rate-limit";
import { deliver } from "./mail";

const limit = 24 * 1024;
function result(status: number) {
  return Response.json(
    { ok: status === 200 },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(status === 429 ? { "Retry-After": retryAfter } : {}),
      },
    },
  );
}

async function readBody(request: Request) {
  if (Number(request.headers.get("content-length")) > limit) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function sameSite(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const url = new URL(origin);
    return (
      ["http:", "https:"].includes(url.protocol) &&
      url.host === (request.headers.get("host") || new URL(request.url).host) &&
      url.origin === origin
    );
  } catch {
    return false;
  }
}

export async function handleInquiry(request: Request, kind: InquiryKind) {
  if (!sameSite(request)) return result(403);
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json"
  )
    return result(415);
  try {
    if (!(await allowRequest(request, kind))) return result(429);
  } catch {
    return result(503);
  }
  let input: unknown;
  try {
    const raw = await readBody(request);
    if (raw === null) return result(413);

    const payload: unknown = JSON.parse(raw);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return result(400);
    input = { kind, ...payload };
  } catch {
    return result(400);
  }
  const schema = kind === "membership" ? membershipSchema : contactSchema;
  const parsed = schema.safeParse(input);
  if (!parsed.success) return result(400);
  const status = await deliver(parsed.data);
  return result(status === "sent" ? 200 : status === "unavailable" ? 503 : 502);
}
