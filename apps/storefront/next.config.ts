import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/site/i18n/request.ts');

// Permanent (301) redirects from the starter's old URLs to the ToolKart URLs
// (docs/adr/0003-urls.md). Keep these forever: links may already be shared or indexed.
// Next.js runs these before the next-intl proxy, so the old /en/... forms are caught here.
const legacyRedirects = [
    {source: '/en/product/:slug', destination: '/p/:slug'},
    {source: '/product/:slug', destination: '/p/:slug'},
    {source: '/en/collection/:slug', destination: '/c/:slug'},
    {source: '/collection/:slug', destination: '/c/:slug'},
    {source: '/en', destination: '/'},
    {source: '/en/:path*', destination: '/:path*'},
];

const nextConfig: NextConfig = {
    cacheComponents: true,
    async redirects() {
        return legacyRedirects.map((r) => ({...r, statusCode: 301 as const}));
    },
    images: {
        // This is necessary to display images from your local Vendure instance
        dangerouslyAllowLocalIP: true,
        remotePatterns: [
            {
                hostname: 'readonlydemo.vendure.io',
            },
            {
                hostname: 'demo.vendure.io'
            },
            {
                hostname: 'localhost'
            }
        ],
    }
};

export default withNextIntl(nextConfig);
