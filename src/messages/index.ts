import { es } from "./es";
export type Locale = "es" | "en";
export type Messages = typeof es;
export const locale: Locale = "es";
const dictionaries: Partial<Record<Locale, Messages>> = { es };
export const messages = dictionaries[locale] ?? es;
