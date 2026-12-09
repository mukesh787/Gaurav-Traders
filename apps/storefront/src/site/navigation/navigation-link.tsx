import NextLink from 'next/link';
import {getRouteLocale} from '@/platform/i18n/server';
import {ComponentProps} from 'react';
import {localizedPath} from '@/config/routes';

type NavigationLinkProps = Omit<ComponentProps<typeof NextLink>, 'href'> & {
    href: string;
};

/**
 * Locale-aware link for cached/static server components (layout, navbar, footer).
 *
 * Uses next/link with rootLocale() and localizedPath() so the default language has
 * no prefix ('as-needed', docs/adr/0003-urls.md).
 * next-intl's Link always calls useLocale() internally which accesses
 * dynamic data and breaks PPR prerendering on routes with dynamic params.
 *
 * For client components, use Link from @/platform/i18n/navigation instead.
 */
export async function NavigationLink({href, ...rest}: NavigationLinkProps) {
    const locale = await getRouteLocale();
    const localizedHref = localizedPath(locale, href);
    return <NextLink href={localizedHref} {...rest} />;
}
