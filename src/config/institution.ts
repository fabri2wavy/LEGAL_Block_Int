import type { Founder, SocialLink } from "@/types/institution";

// Marca acreditada en el arte original. No se ha recibido una razón social registral.
export const institution = {
  name: "LEGAL Block Int",
  logo: "/branding/legal-block-int.webp",
  socialImage: "/branding/social.png",
  email: process.env.INSTITUTION_EMAIL?.trim() || null,
  bylaws: null as string | null,
  networks: [] as SocialLink[],
  founders: [{ role: "president" }, { role: "vicePresident" }] as Founder[],
};
export const images = {
  portico: "/images/portico.webp",
  flags: "/images/banderas.webp",
  library: "/images/biblioteca.webp",
  city: "/images/ciudad.webp",
  network: "/branding/red.webp",
  map: "/branding/mapa.webp",
};
