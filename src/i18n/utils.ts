import { defaultLocale, ui, type Locale, type UiKey } from "./ui";

export type NavRoute = "home" | "blog" | "projects" | "about";

export function normalizeLocale(lang?: string): Locale {
  return lang === "en" ? "en" : defaultLocale;
}

export function useTranslations(lang?: string) {
  const locale = normalizeLocale(lang);

  return function t(key: UiKey, params?: Record<string, string | number>): string {
    let text: string = ui[locale][key] ?? ui[defaultLocale][key];
    if (params) {
      for (const [paramKey, value] of Object.entries(params)) {
        text = text.replaceAll(`{${paramKey}}`, String(value));
      }
    }
    return text;
  };
}

export function getLocalizedPath(lang: Locale, route: NavRoute): string {
  return route === "home" ? `/${lang}/` : `/${lang}/${route}`;
}
