"use client";

import { useEffect } from "react";
import { LOCALE_STORAGE_KEY, type Locale } from "@/i18n/config";

/**
 * Guarda el idioma que el visitante está viendo, para que la página raíz
 * (public/index.html) lo lleve directo a él la próxima vez.
 */
export function useRememberLocale(locale: Locale) {
  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Navegación privada o almacenamiento bloqueado: no es crítico.
    }
  }, [locale]);
}
