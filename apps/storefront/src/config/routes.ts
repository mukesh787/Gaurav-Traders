import {routing} from '@/platform/i18n/routing';

/**
 * The one place that builds public URLs (docs/seo.md, docs/adr/0003-urls.md).
 * Products live at /p/<slug>, categories at /c/<slug>. Never put IDs, prices or
 * dates in these paths: they are permanent.
 */
export const productPath = (slug: string) => `/p/${slug}`;
export const collectionPath = (slug: string) => `/c/${slug}`;

/** Adds the language prefix only for non-default languages ('as-needed'). */
export function localizedPath(locale: string, path: string): string {
    if (locale === routing.defaultLocale) return path;
    return path === '/' ? `/${locale}` : `/${locale}${path}`;
}
