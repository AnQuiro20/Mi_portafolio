import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/noto-sans-kr";
import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SITE } from "@/constants/site";
import { LOCALES, LOCALE_TAGS, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { asset } from "@/lib/asset";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

/** Export estático: se genera una página por idioma y no se aceptan otros. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#13453B",
};

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { meta } = getDictionary(locale);
  const pageUrl = `${SITE.url}/${locale}/`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE.name }],
    icons: { icon: asset("favicon.svg") },
    alternates: {
      canonical: pageUrl,
      languages: Object.fromEntries(LOCALES.map((code) => [LOCALE_TAGS[code], `${SITE.url}/${code}/`])),
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: meta.title,
      description: meta.description,
      locale: LOCALE_TAGS[locale].replace("-", "_"),
      images: [{ url: `${SITE.url}/${SITE.ogImage}` }],
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={LOCALE_TAGS[locale]}>
      <body>{children}</body>
    </html>
  );
}
