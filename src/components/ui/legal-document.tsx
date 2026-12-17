import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { legalTexts } from "@/content/resources";
import type { LegalPage } from "@/types/institution";
import { messages as t } from "@/messages";

export function legalMetadata(slug: LegalPage): Metadata {
  const published = legalTexts[slug].length > 0;
  return {
    title: t.legal[slug],
    description: published ? t.legal[slug] : t.legal.pending,
    alternates: { canonical: `/${slug}` },
    robots: { index: published, follow: true },
  };
}
export async function LegalDocument({ slug }: { slug: LegalPage }) {
  // Render with the nonce of the current request.
  await headers();
  const paragraphs = legalTexts[slug];
  return (
    <article className="wrap legal-page section-pad">
      <p className="eyebrow">{t.a11y.legal}</p>
      <h1 className="section-title">{t.legal[slug]}</h1>
      {paragraphs.length ? (
        paragraphs.map((p) => (
          <p key={p} className="copy">
            {p}
          </p>
        ))
      ) : (
        <>
          <p className="font-semibold">{t.legal.pending}</p>
          <p className="copy">{t.legal.note}</p>
        </>
      )}
      <Link href="/" className="text-link">
        <ArrowLeft aria-hidden size={18} />
        {t.legal.back}
      </Link>
    </article>
  );
}
