import { headers } from "next/headers";
import { Hero } from "@/components/sections/hero";
import { About, Mission, Values } from "@/components/sections/about";
import { Expertise, Activities } from "@/components/sections/practice";
import { Founders } from "@/components/sections/founders";
import { Contact, Governance, Membership } from "@/components/sections/participate";
import { siteOrigin } from "@/config/site";
import { institution } from "@/config/institution";
import { messages as t } from "@/messages";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const origin = siteOrigin();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: institution.name,
    description: t.meta.description,
    ...(origin.startsWith("https:")
      ? { url: origin, logo: new URL(institution.logo, origin).href }
      : {}),
    ...(institution.email ? { email: institution.email } : {}),
    ...(institution.networks.length
      ? { sameAs: institution.networks.map((link) => link.href) }
      : {}),
  };
  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <About />
      <Mission />
      <Values />
      <Expertise />
      <Activities />
      <Founders />
      <Membership />
      <Governance />
      <Contact />
    </>
  );
}
