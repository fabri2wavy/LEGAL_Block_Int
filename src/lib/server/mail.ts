import { z } from "zod";
import { institution } from "@/config/institution";
import { messages as t } from "@/messages";
import type { Inquiry, InquiryKind } from "@/lib/validation";

const m = t.forms;
function emailText(data: Inquiry) {
  const f = m.fields;
  const fields =
    data.kind === "membership"
      ? [
          [f.fullName, data.name],
          [f.email, data.email],
          [f.country, data.country],
          [f.jurisdiction, data.jurisdiction],
          [f.profession, data.profession],
          [f.organization, data.organization],
          [f.specialty, data.specialty],
          [f.linkedin, data.linkedin],
          [f.motivation, data.motivation],
        ]
      : [
          [f.name, data.name],
          [f.email, data.email],
          [f.jurisdiction, data.jurisdiction],
          [f.reason, m.reasons[data.reason]],
          [f.message, data.message],
        ];
  fields.push([f.consent, m.accepted]);
  return fields
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}\n  ${value?.replace(/\r\n?|\n/g, "\n  ")}`)
    .join("\n\n");
}

function mailConfig(kind: InquiryKind) {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.MAIL_FROM?.trim();
  const to =
    (kind === "membership" && process.env.MEMBERSHIP_TO?.trim()) || process.env.CONTACT_TO?.trim();
  if (!key || !z.email().safeParse(from).success || !z.email().safeParse(to).success) return null;
  return { key, from, to };
}

export function mailAvailable(kind: InquiryKind) {
  return Boolean(mailConfig(kind));
}

export async function deliver(data: Inquiry): Promise<"sent" | "unavailable" | "failed"> {
  const config = mailConfig(data.kind);
  if (!config) return "unavailable";
  const { key, from, to } = config;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `${institution.name} · ${m.subject[data.kind]}`,
        text: emailText(data),
      }),
    });
    if (!response.ok) return "failed";
    const confirmed = z.object({ id: z.string().trim().min(1) }).safeParse(await response.json());
    return confirmed.success ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
