import assert from "node:assert/strict";
import { test } from "node:test";
import { contactSchema, membershipSchema } from "@/lib/validation";
import { handleInquiry } from "@/lib/server/handle-inquiry";
import { deliver } from "@/lib/server/mail";
import { allowRequest } from "@/lib/server/rate-limit";

const shared = {
  name: " Nombre de prueba ",
  email: "prueba@example.org",
  jurisdiction: "Prueba",
  consent: true,
  website: "",
};
const contact = {
  kind: "contact",
  ...shared,
  reason: "academic",
  message: "Una consulta.\nSegunda línea.",
};
const membership = {
  kind: "membership",
  ...shared,
  country: "Prueba",
  profession: "Prueba",
  organization: "Prueba",
  specialty: "Prueba",
  motivation: "Consulta de prueba.",
};
for (const key of [
  "RESEND_API_KEY",
  "MAIL_FROM",
  "CONTACT_TO",
  "MEMBERSHIP_TO",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
  "RATE_LIMIT_SECRET",
]) {
  delete process.env[key];
}
function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://example.org/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("se normaliza el nombre y se conservan párrafos", () => {
  const parsed = contactSchema.parse(contact);
  assert.equal(parsed.name, shared.name.trim());
  assert.equal(parsed.message, contact.message);
});

test("el consentimiento, el tipo y los campos se comprueban en el servidor", () => {
  for (const invalid of [
    { consent: false },
    { consent: "true" },
    { email: "no válido" },
    { email: "prueba@example.org\r\nBcc: otro@example.org" },
    { reason: "" },
    { jurisdiction: "   " },
    { name: "uno\ndos" },
    { message: "x".repeat(3001) },
    { website: "spam" },
    { to: "otro@example.org" },
  ]) {
    assert.equal(contactSchema.safeParse({ ...contact, ...invalid }).success, false);
  }
  assert(!membershipSchema.safeParse(contact).success);
});

test("LinkedIn es opcional y solo se admiten perfiles HTTPS", () => {
  for (const linkedin of [
    undefined,
    "",
    "https://www.linkedin.com/in/prueba",
    "https://es.linkedin.com/in/prueba/",
  ]) {
    assert(membershipSchema.safeParse({ ...membership, linkedin }).success);
  }
  for (const linkedin of [
    "https://linkedin.com.invalid/in/prueba",
    "javascript:alert(1)",
    "http://www.linkedin.com/in/prueba",
    "https://linkedin.com/empresa",
  ]) {
    assert(!membershipSchema.safeParse({ ...membership, linkedin }).success);
  }
});

test("las rutas rechazan origen, formato, tamaño excesivo, trampas y falta de proveedor", async () => {
  assert.equal(
    (await handleInquiry(post(contact, { origin: "https://otro.invalid" }), "contact")).status,
    403,
  );
  assert.equal(
    (await handleInquiry(post(contact, { "content-type": "text/plain" }), "contact")).status,
    415,
  );
  assert.equal((await handleInquiry(post("x".repeat(25000)), "contact")).status, 413);
  assert.equal((await handleInquiry(post({ ...contact, website: "spam" }), "contact")).status, 400);
  assert.equal((await handleInquiry(post({ ...contact, consent: false }), "contact")).status, 400);
  assert.equal((await handleInquiry(post(contact), "membership")).status, 400);
  for (const [kind, data] of [
    ["contact", contact],
    ["membership", membership],
  ] as const) {
    const response = await handleInquiry(post(data), kind);
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { ok: false });
  }
});

test("el límite local no acepta cabeceras de IP falsificadas", async () => {
  for (let i = 0; i < 6; i++) {
    assert.equal(
      await allowRequest(post(contact, { "x-forwarded-for": `192.0.2.${i}` }), "limit-test"),
      i < 5,
    );
  }
});

test("nunca se confirma el envío sin una respuesta válida con identificador", async (context) => {
  process.env.RESEND_API_KEY = "test";
  process.env.MAIL_FROM = "from@example.org";
  process.env.CONTACT_TO = "contact@example.org";
  process.env.MEMBERSHIP_TO = "membership@example.org";
  const data = contactSchema.parse(contact);
  const provider = context.mock.method(globalThis, "fetch", async () =>
    Response.json({ error: "denied" }, { status: 403 }),
  );
  assert.equal(await deliver(data), "failed");
  provider.mock.mockImplementation(async () => Response.json({}));
  assert.equal(await deliver(data), "failed");
  provider.mock.mockImplementation(async () => {
    throw new Error("offline");
  });
  assert.equal(await deliver(data), "failed");
  provider.mock.mockImplementation(async () => Response.json({ id: "test-response" }));
  for (const inquiry of [data, membershipSchema.parse(membership)]) {
    assert.equal(await deliver(inquiry), "sent");
    const [url, options] = provider.mock.calls.at(-1)!.arguments;
    assert(typeof options?.body === "string");
    const body = JSON.parse(options.body);
    assert.equal(url, "https://api.resend.com/emails");
    assert.deepEqual(body.to, [inquiry.kind + "@example.org"]);
    assert.equal(body.reply_to, shared.email);
    assert(!body.html);
    assert(body.text.includes(shared.name.trim()));
  }
});

test("el límite compartido usa un identificador opaco y falla de forma segura", async (context) => {
  process.env.VERCEL = "1";
  process.env.UPSTASH_REDIS_REST_URL = "https://example.org";
  process.env.UPSTASH_REDIS_REST_TOKEN = "test";
  process.env.RATE_LIMIT_SECRET = "test";
  const request = () => post(contact, { "x-vercel-forwarded-for": "192.0.2.51" });
  const redis = context.mock.method(globalThis, "fetch", async () => Response.json({ result: 6 }));
  const response = await handleInquiry(request(), "contact");
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "600");
  const serialized = redis.mock.calls[0].arguments[1]?.body;
  assert(typeof serialized === "string" && !serialized.includes("192.0.2.51"));
  redis.mock.mockImplementation(async () => Response.json({ error: "error" }));
  assert.equal((await handleInquiry(request(), "contact")).status, 503);
});
