import {defineRouting} from 'next-intl/routing';

// ToolKart launches in English only (docs/adr/0003-urls.md).
// 'as-needed' keeps the default language without a prefix (/p/drill), so another
// language can be added later with a prefix (e.g. 'hi' at /hi/p/drill) without
// changing any English URL.
export const routing = defineRouting({
    locales: ['en'],
    defaultLocale: 'en',
    localePrefix: 'as-needed',
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, string> = {
    en: 'English',
};
