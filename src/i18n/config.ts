export const LOCALES = ["es", "en", "pt", "ko"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

/** Nombre de cada idioma escrito en ese mismo idioma. */
export const LOCALE_LABELS: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
  ko: "한국어",
};

/** Etiqueta BCP 47 para <html lang>, Intl y Open Graph. */
export const LOCALE_TAGS: Record<Locale, string> = {
  es: "es-CR",
  en: "en-US",
  pt: "pt-BR",
  ko: "ko-KR",
};

/** Clave de localStorage compartida con public/index.html (detección de idioma). */
export const LOCALE_STORAGE_KEY = "preferred-locale";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
