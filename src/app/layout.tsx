import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/header";
import { Brand } from "@/components/layout/brand";
import { Footer } from "@/components/layout/footer";
import { institution } from "@/config/institution";
import { siteOrigin } from "@/config/site";
import { locale, messages as t } from "@/messages";
import "./globals.css";

const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-regular.woff2", weight: "400" },
    { path: "./fonts/montserrat-medium.woff2", weight: "500" },
    { path: "./fonts/montserrat-semibold.woff2", weight: "600" },
    { path: "./fonts/montserrat-bold.woff2", weight: "700" },
  ],
  variable: "--montserrat",
  display: "swap",
  adjustFontFallback: "Arial",
});
const serif = localFont({
  src: [
    { path: "./fonts/source-serif-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--source-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const viewport: Viewport = { themeColor: "#08172a" };
export function generateMetadata(): Metadata {
  const title = `${institution.name} | ${t.meta.title}`;
  return {
    metadataBase: new URL(siteOrigin()),
    title: { default: title, template: `%s | ${institution.name}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_ES" : "en_US",
      siteName: institution.name,
      title,
      description: t.meta.description,
      images: [{ url: institution.socialImage, width: 1200, height: 630, alt: institution.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.meta.description,
      images: [institution.socialImage],
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={locale}
      className={`${montserrat.variable} ${serif.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip-link" href="#contenido">
          {t.a11y.skip}
        </a>
        <Header brand={<Brand />} />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
