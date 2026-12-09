import { PluginCommonModule, VendurePlugin } from '@vendure/core';
import { productCustomFields, productVariantCustomFields } from './catalog-custom-fields';

/**
 * Catalog module: adds ToolKart's product fields (SEO, legal, HSN, MRP, size) to
 * Vendure's built-in Product and ProductVariant. No new tables and no second catalog:
 * Vendure stays the single source of truth (docs/adr/0005-catalog-fields.md).
 */
@VendurePlugin({
    imports: [PluginCommonModule],
    configuration: config => {
        config.customFields.Product.push(...productCustomFields);
        config.customFields.ProductVariant.push(...productVariantCustomFields);
        return config;
    },
    compatibility: '^3.0.0',
})
export class CatalogPlugin {}
