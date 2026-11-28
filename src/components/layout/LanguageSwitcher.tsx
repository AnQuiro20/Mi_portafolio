"use client";

import { useRouter } from "next/navigation";
import type { ChangeEvent } from "react";
import { FaGlobe } from "react-icons/fa6";
import { useRememberLocale } from "@/hooks/useRememberLocale";
import { LOCALES, LOCALE_LABELS, isLocale, type Locale } from "@/i18n/config";
import styles from "@/components/layout/LanguageSwitcher.module.css";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

/** Selector nativo: accesible por teclado y lector de pantalla sin trabajo extra. */
export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const router = useRouter();
  useRememberLocale(locale);

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value;
    if (!isLocale(next) || next === locale) return;
    // Conserva la sección en la que estaba el visitante.
    router.push(`/${next}/${window.location.hash}`);
  }

  return (
    <label className={styles.switcher}>
      <FaGlobe aria-hidden className={styles.icon} />
      <span className="visually-hidden">{label}</span>
      <select value={locale} onChange={handleChange} className={styles.select}>
        {LOCALES.map((code) => (
          <option key={code} value={code} lang={code}>
            {LOCALE_LABELS[code]}
          </option>
        ))}
      </select>
    </label>
  );
}
