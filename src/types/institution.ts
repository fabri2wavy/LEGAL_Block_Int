export type Founder = {
  role: "president" | "vicePresident";
  name?: string;
  portrait?: string;
  biography?: string;
  expertise?: string;
  experience?: string;
  education?: string;
  linkedin?: `https://${string}`;
};

export type SocialLink = { label: string; href: `https://${string}` };
export type Activity = "research" | "conferences" | "groups" | "education";
export type ActivityLink = { title: string; href: string };
export type LegalPage = "aviso-legal" | "privacidad" | "cookies";
