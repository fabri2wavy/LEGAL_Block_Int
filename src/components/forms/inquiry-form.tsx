"use client";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ArrowRight, CheckCircle, Info, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inquirySchema, limits, reasons, type Inquiry, type InquiryKind } from "@/lib/validation";
import { messages as t } from "@/messages";

const m = t.forms;
const contactFields = ["name", "email", "jurisdiction", "reason", "message"] as const;
const membershipFields = [
  "name",
  "email",
  "country",
  "jurisdiction",
  "profession",
  "organization",
  "specialty",
  "linkedin",
  "motivation",
] as const;
type Field = (typeof contactFields)[number] | (typeof membershipFields)[number];
const autocomplete: Partial<Record<Field, string>> = {
  name: "name",
  email: "email",
  country: "country-name",
  organization: "organization",
  profession: "organization-title",
  linkedin: "url",
};

export function InquiryForm({ kind, available }: { kind: InquiryKind; available: boolean }) {
  const membership = kind === "membership";
  const [feedback, setFeedback] = useState<{ error: boolean; message: string } | null>(null);
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (feedback) status.current?.scrollIntoView({ block: "nearest" });
  }, [feedback]);
  const { register, handleSubmit, formState, getFieldState, reset } = useForm<Inquiry>({
    defaultValues: { kind, website: "", consent: false },
    resolver: zodResolver(inquirySchema),
  });
  const { isSubmitting, errors } = formState;
  const url = `/api/${kind}`;
  async function submit(values: Inquiry) {
    if (!available) {
      setFeedback({ error: true, message: m.unavailable });
      return;
    }
    setFeedback(null);
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(18000),
      });
      if (response.ok && (await response.json()).ok === true) {
        reset();
        setFeedback({ error: false, message: m.success[kind] });
        return;
      }
      const message =
        response.status === 503
          ? m.unavailable
          : response.status === 429
            ? m.limited
            : response.status === 400
              ? m.review
              : m.failed;
      setFeedback({ error: true, message });
    } catch {
      setFeedback({ error: true, message: m.failed });
    }
  }
  function field(key: Field) {
    const id = `${kind}-${key}`;
    const error = getFieldState(key, formState).error;
    const common = {
      id,
      ...register(key),
      required: key !== "linkedin",
      "aria-invalid": !!error,
      "aria-describedby": error ? `${id}-error` : undefined,
    };
    const multiline = key === "message" || key === "motivation";
    const label = key === "name" && membership ? m.fields.fullName : m.fields[key];
    return (
      <div key={key} className={multiline ? "field sm:col-span-2" : "field"}>
        <label htmlFor={id}>
          {label} {key === "linkedin" && <span>{m.optional}</span>}
        </label>
        {multiline ? (
          <textarea rows={membership ? 3 : 5} {...common} maxLength={limits[key]} />
        ) : key === "reason" ? (
          <select {...common} defaultValue="">
            <option value="" disabled>
              {m.choose}
            </option>
            {reasons.map((reason) => (
              <option key={reason} value={reason}>
                {m.reasons[reason]}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={key === "email" ? "email" : key === "linkedin" ? "url" : "text"}
            autoComplete={autocomplete[key]}
            maxLength={limits[key]}
            {...common}
          />
        )}
        {error && (
          <p role="alert" className="field-error" id={`${id}-error`}>
            {error.message}
          </p>
        )}
      </div>
    );
  }
  return (
    <form
      noValidate
      method="post"
      action={url}
      aria-busy={isSubmitting}
      className="inquiry"
      onSubmit={handleSubmit(submit, () => setFeedback(null))}
      onChange={() => {
        if (feedback) setFeedback(null);
      }}
    >
      {!available && (
        <p className="delivery-note">
          <Info size={17} aria-hidden className="shrink-0" />
          {m.pending}
        </p>
      )}
      <div aria-hidden="true" className="trap">
        <label>
          {m.fields.website}
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>
      <div className="field-grid grid sm:grid-cols-2">
        {(membership ? membershipFields : contactFields).map(field)}
      </div>
      <div className="consent">
        <input
          type="checkbox"
          id={`${kind}-consent`}
          {...register("consent")}
          required
          aria-invalid={!!errors.consent}
          aria-describedby={errors.consent ? `${kind}-consent-error` : undefined}
        />
        <div>
          <label htmlFor={`${kind}-consent`}>
            {membership ? m.membershipConsent : m.contactConsent}
          </label>{" "}
          <Link
            className="underline underline-offset-2"
            href="/privacidad"
            target="_blank"
            rel="noopener"
          >
            {t.legal.privacidad}
          </Link>
          {errors.consent && (
            <p role="alert" className="field-error" id={`${kind}-consent-error`}>
              {errors.consent.message}
            </p>
          )}
        </div>
      </div>
      <button className="button button-navy" type="submit" disabled={isSubmitting}>
        {isSubmitting ? m.sending : m.submit[kind]}
        {isSubmitting ? (
          <LoaderCircle aria-hidden className="motion-safe:animate-spin" size={18} />
        ) : (
          <ArrowRight aria-hidden size={18} />
        )}
      </button>
      <div ref={status} aria-live="polite" role="status" aria-atomic="true">
        {feedback && (
          <p className={`form-feedback ${feedback.error ? "field-error" : ""}`}>
            {!feedback.error && <CheckCircle size={20} className="shrink-0" aria-hidden />}
            {feedback.message}
          </p>
        )}
      </div>
    </form>
  );
}
