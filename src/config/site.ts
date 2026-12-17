export function siteOrigin() {
  const host =
    process.env.VERCEL_ENV === "production"
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL;
  const raw = process.env.SITE_URL?.trim() || (host ? `https://${host}` : "http://localhost:3000");
  return new URL(raw).origin;
}

export const navigation = [
  "inicio",
  "nosotros",
  "especializacion",
  "actividades",
  "fundadores",
  "membresia",
  "contacto",
] as const;
export type SectionId = (typeof navigation)[number];
export const legalPaths = ["aviso-legal", "privacidad", "cookies"] as const;
