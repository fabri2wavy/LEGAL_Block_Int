import { z } from "zod";
import { messages as t } from "@/messages";

// Avoid the dynamic-code probe under a strict Content Security Policy.
z.config({ jitless: true });
const m = t.forms;
export const reasons = ["membership", "alliances", "academic", "other"] as const;
export const limits = {
  name: 120,
  email: 254,
  country: 100,
  jurisdiction: 160,
  profession: 140,
  organization: 180,
  specialty: 180,
  linkedin: 360,
  motivation: 3000,
  message: 3000,
};
const trimmed = () => z.string().trim().normalize("NFC");
const line = (max: number) =>
  trimmed()
    .min(1, m.required)
    .max(max, m.tooLong)
    .refine((s) => !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(s), m.invalid);
const paragraph = (max: number) =>
  trimmed()
    .min(1, m.required)
    .max(max, m.tooLong)
    .refine((s) => !/[\p{Cc}]/u.test(s.replace(/[\r\n\t]/g, "")), m.invalid);
const linkedin = trimmed()
  .max(limits.linkedin, m.tooLong)
  .refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return (
        url.protocol === "https:" &&
        /^(?:[a-z]{2,3}\.)?linkedin\.com$/i.test(url.hostname) &&
        !url.username &&
        !url.password &&
        !url.port &&
        /^\/in\/[^/]+\/?$/.test(url.pathname) &&
        !/[\s\p{Cc}]/u.test(value)
      );
    } catch {
      return false;
    }
  }, m.invalidLinkedin)
  .optional();

const shared = {
  name: line(limits.name),
  email: trimmed().min(1, m.required).max(limits.email, m.tooLong).pipe(z.email(m.invalidEmail)),
  jurisdiction: line(limits.jurisdiction),
  consent: z.boolean({ error: m.consentRequired }).refine(Boolean, m.consentRequired),
  website: z.string().max(0, m.invalid).optional(),
};

export const contactSchema = z.strictObject({
  ...shared,
  kind: z.literal("contact"),
  reason: z.enum(reasons, { error: m.reasonRequired }),
  message: paragraph(limits.message),
});

export const membershipSchema = z.strictObject({
  ...shared,
  kind: z.literal("membership"),
  country: line(limits.country),
  profession: line(limits.profession),
  organization: line(limits.organization),
  specialty: line(limits.specialty),
  linkedin,
  motivation: paragraph(limits.motivation),
});
export const inquirySchema = z.discriminatedUnion("kind", [contactSchema, membershipSchema]);
export type Inquiry = z.infer<typeof inquirySchema>;
export type InquiryKind = Inquiry["kind"];
