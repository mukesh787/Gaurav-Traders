import { CustomFieldConfig, LanguageCode } from '@vendure/core';

/**
 * ToolKart catalog fields (docs/adr/0005-catalog-fields.md, system design section 4).
 *
 * Product  = the product family and its page (shared by every variant).
 * Variant  = the exact item a customer buys (has its own SKU, price, stock, HSN, MRP).
 *
 * Brand is NOT a field here: it is the "Brand" facet, so it is entered once and also
 * drives the category filters. Seller details (business name, GSTIN, address) are the
 * same for every product and are added with the invoices in Step 9.
 */

const en = (value: string) => [{ languageCode: LanguageCode.en, value }];

const SEO = 'SEO';
const LEGAL = 'Legal & specs';

const maxLength = (max: number, label: string) => (value?: string | null) => {
    if (value && value.length > max) {
        return `${label} must be ${max} characters or fewer (now ${value.length}).`;
    }
};

const positiveInt = (label: string) => (value?: number | null) => {
    if (value != null && (!Number.isInteger(value) || value < 0)) {
        return `${label} must be a whole number of 0 or more.`;
    }
};

export const productCustomFields: CustomFieldConfig[] = [
    // --- SEO (docs/seo.md) -------------------------------------------------------------
    {
        name: 'metaTitle',
        type: 'localeString',
        nullable: true,
        label: en('SEO title'),
        description: en(
            'Shown in Google results and the browser tab. About 50-60 characters, e.g. ' +
                '"Bosch Impact Drill 600W | ToolKart". Leave empty to use the product name.',
        ),
        validate: maxLength(70, 'SEO title'),
        ui: { tab: SEO },
    },
    {
        name: 'metaDescription',
        type: 'localeText',
        nullable: true,
        label: en('SEO description'),
        description: en(
            'Shown under the title in Google. About 140-160 characters: the key spec and a ' +
                'reason to buy. Leave empty to use the start of the description.',
        ),
        validate: maxLength(170, 'SEO description'),
        ui: { tab: SEO },
    },

    // --- Legal and product details (system design sections 4 and 16) ---------------------
    {
        name: 'countryOfOrigin',
        type: 'string',
        nullable: true,
        label: en('Country of origin'),
        description: en('Required on Indian e-commerce listings. Printed on the box, e.g. "India", "China".'),
        validate: maxLength(60, 'Country of origin'),
        ui: { tab: LEGAL },
    },
    {
        name: 'manufacturer',
        type: 'text',
        nullable: true,
        label: en('Manufacturer name and address'),
        description: en('From the box label. Required on Indian e-commerce listings.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'importer',
        type: 'text',
        nullable: true,
        label: en('Importer name and address'),
        description: en('Only for imported products. From the box label.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'warranty',
        type: 'localeString',
        nullable: true,
        label: en('Warranty'),
        description: en('e.g. "1 year manufacturer warranty". Leave empty if none.'),
        validate: maxLength(120, 'Warranty'),
        ui: { tab: LEGAL },
    },
    {
        name: 'inTheBox',
        type: 'localeText',
        nullable: true,
        label: en("What's in the box"),
        description: en('One item per line, e.g. "Drill, 2 bits, carry case".'),
        ui: { tab: LEGAL },
    },
    {
        name: 'compatibility',
        type: 'localeText',
        nullable: true,
        label: en('Compatibility'),
        description: en('What it works with, e.g. "Fits all 13 mm chucks". Optional.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'safetyNotes',
        type: 'localeText',
        nullable: true,
        label: en('Safety notes'),
        description: en('e.g. "Wear eye protection". Optional.'),
        ui: { tab: LEGAL },
    },
];

export const productVariantCustomFields: CustomFieldConfig[] = [
    {
        name: 'hsnCode',
        type: 'string',
        nullable: true,
        label: en('HSN code'),
        description: en(
            '4, 6 or 8 digits, from the supplier bill. Decides the GST rate: pick the matching ' +
                'GST tax category above. Needed on GST invoices.',
        ),
        validate: (value?: string | null) => {
            if (value && !/^(\d{4}|\d{6}|\d{8})$/.test(value)) {
                return 'HSN code must be 4, 6 or 8 digits, with no spaces.';
            }
        },
        ui: { tab: LEGAL },
    },
    {
        name: 'mrp',
        type: 'int',
        nullable: true,
        label: en('MRP'),
        description: en(
            'Maximum retail price printed on the pack, including all taxes. Shown crossed out ' +
                'next to the selling price. Should be equal to or higher than the selling price.',
        ),
        validate: positiveInt('MRP'),
        ui: { component: 'currency-form-input', tab: LEGAL },
    },
    {
        name: 'modelNumber',
        type: 'string',
        nullable: true,
        label: en('Model number'),
        description: en('Manufacturer model, e.g. "GSB 600". From the box.'),
        validate: maxLength(60, 'Model number'),
        ui: { tab: LEGAL },
    },
    {
        name: 'packQuantity',
        type: 'int',
        nullable: false,
        defaultValue: 1,
        min: 1,
        label: en('Pack quantity'),
        description: en('How many pieces one purchase contains, e.g. 1, or 100 for a box of screws.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'netQuantity',
        type: 'string',
        nullable: true,
        label: en('Net quantity'),
        description: en('As printed on the pack, e.g. "1 N", "500 g", "5 m". Required on Indian listings.'),
        validate: maxLength(40, 'Net quantity'),
        ui: { tab: LEGAL },
    },
    {
        name: 'weightGrams',
        type: 'int',
        nullable: true,
        min: 0,
        label: en('Weight (grams)'),
        description: en('Packed weight. Used later for courier charges.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'lengthMm',
        type: 'int',
        nullable: true,
        min: 0,
        label: en('Length (mm)'),
        description: en('Packed size. Used later for courier charges.'),
        ui: { tab: LEGAL },
    },
    {
        name: 'widthMm',
        type: 'int',
        nullable: true,
        min: 0,
        label: en('Width (mm)'),
        ui: { tab: LEGAL },
    },
    {
        name: 'heightMm',
        type: 'int',
        nullable: true,
        min: 0,
        label: en('Height (mm)'),
        ui: { tab: LEGAL },
    },
];
