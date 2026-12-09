import { InitialData, LanguageCode } from '@vendure/core';

/**
 * ToolKart's starting setup for a fresh database (docs/adr/0004-currency-and-tax.md).
 *
 * - One zone, "India", containing India only. It becomes the default tax and shipping zone.
 * - One tax category per GST rate. Each product variant is put in the category that matches
 *   its HSN code. Confirm the rate for each HSN code with an accountant before launch.
 * - Prices are entered GST-inclusive (set on the channel by seed.ts, not here).
 *
 * Shipping and payment below are placeholders so the cart and checkout can be tested.
 * Replace them in Step 5 (shipping) and Step 6 (payment gateway).
 */
export const INDIA_ZONE = 'India';

export const indiaInitialData: InitialData = {
    defaultLanguage: LanguageCode.en,
    defaultZone: INDIA_ZONE,
    countries: [{ name: 'India', code: 'IN', zone: INDIA_ZONE }],
    taxRates: [
        { name: 'GST 18%', percentage: 18 },
        { name: 'GST 12%', percentage: 12 },
        { name: 'GST 5%', percentage: 5 },
        { name: 'GST 28%', percentage: 28 },
        { name: 'GST 0%', percentage: 0 },
    ],
    shippingMethods: [
        // Price is in paise. 0 = free. Placeholder until Step 5.
        { name: 'Standard delivery', price: 0 },
    ],
    paymentMethods: [
        {
            // Dev-only fake payment. Replaced by the Indian gateway handler in Step 6.
            name: 'Test payment (dev only)',
            handler: {
                code: 'dummy-payment-handler',
                arguments: [{ name: 'automaticSettle', value: 'false' }],
            },
        },
    ],
    collections: [],
};
