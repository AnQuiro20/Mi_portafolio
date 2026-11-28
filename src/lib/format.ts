import { LOCALE_TAGS, type Locale } from "@/i18n/config";

/** Reemplaza marcadores {clave} de los diccionarios. */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}

/** Une nombres según las reglas del idioma: "Microsoft y LinkedIn", "Microsoft and LinkedIn"… */
export function formatList(items: string[], locale: Locale): string {
  return new Intl.ListFormat(LOCALE_TAGS[locale], { style: "long", type: "conjunction" }).format(items);
}

const DAY_MS = 86_400_000;

/** "hace 3 días", "3 days ago", "há 3 dias", "3일 전"… usando Intl. */
export function formatRelativeTime(isoDate: string, locale: Locale, now: number = Date.now()): string {
  const days = Math.round((new Date(isoDate).getTime() - now) / DAY_MS);
  const rtf = new Intl.RelativeTimeFormat(LOCALE_TAGS[locale], { numeric: "auto" });

  if (Math.abs(days) < 30) return rtf.format(days, "day");
  const months = Math.round(days / 30);
  if (Math.abs(months) < 12) return rtf.format(months, "month");
  return rtf.format(Math.round(months / 12), "year");
}
