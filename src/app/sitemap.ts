import type { MetadataRoute } from "next";
import { siteOrigin, legalPaths } from "@/config/site";
import { legalTexts } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  return [
    { url: `${origin}/` },
    ...legalPaths
      .filter((key) => legalTexts[key].length > 0)
      .map((key) => ({ url: `${origin}/${key}` })),
  ];
}
