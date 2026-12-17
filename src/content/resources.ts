import type { Activity, ActivityLink, LegalPage } from "@/types/institution";

// Add only approved resources to their corresponding activity.
export const activityLinks: Record<Activity, ActivityLink[]> = {
  research: [],
  conferences: [],
  groups: [],
  education: [],
};

// Paragraphs in the active language. Empty arrays keep the review notice and noindex.
export const legalTexts: Record<LegalPage, string[]> = {
  "aviso-legal": [],
  privacidad: [],
  cookies: [],
};
