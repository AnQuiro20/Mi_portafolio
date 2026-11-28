import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import en from "@/i18n/dictionaries/en";
import es from "@/i18n/dictionaries/es";
import ko from "@/i18n/dictionaries/ko";
import pt from "@/i18n/dictionaries/pt";

/**
 * Los cuatro diccionarios se resuelven en build (export estático), así que
 * importarlos de forma estática no agrega peso al cliente: cada página
 * recibe solo el suyo como props.
 */
const DICTIONARIES: Record<Locale, Dictionary> = { es, en, pt, ko };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
