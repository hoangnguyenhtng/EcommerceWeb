import { routing } from "@/i18n/routing";

export function localizedPath(path: string, locale?: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const loc = locale || routing.defaultLocale;
  if (loc === routing.defaultLocale) return normalized;
  return `/${loc}${normalized}`;
}
