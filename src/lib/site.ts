import { routing } from "@/i18n/routing";

/**
 * Canonical production origin, used for SEO (canonical, sitemap, robots) and for every link sent
 * to customers (PDF voucher, WhatsApp, emails). Set NEXT_PUBLIC_SITE_URL to the custom domain once
 * it exists; otherwise Vercel's production domain is used (never a domain that does not resolve).
 */
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProduction ? `https://${vercelProduction}` : "https://payless-tn.vercel.app")
).replace(/\/$/, "");
export const SITE_NAME = "Payless Car Rental Tunisie";
export const LOCALES = routing.locales;
export type SiteLocale = (typeof routing.locales)[number];

export const OG_LOCALE: Record<SiteLocale, string> = { fr: "fr_TN", en: "en_US", ar: "ar_TN" };
export const HTML_LANG: Record<SiteLocale, string> = { fr: "fr-TN", en: "en", ar: "ar-TN" };

/** Absolute URL for a locale + path ("/vehicles"). */
export function localeUrl(locale: string, path = ""): string {
  const clean = path === "/" ? "" : path;
  return `${SITE_URL}/${locale}${clean}`;
}

/** hreflang alternates for a path, including x-default (French is the default market). */
export function languageAlternates(path = ""): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of LOCALES) map[HTML_LANG[l]] = localeUrl(l, path);
  map["x-default"] = localeUrl(routing.defaultLocale, path);
  return map;
}
