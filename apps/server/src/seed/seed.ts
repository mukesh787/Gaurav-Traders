/**
 * Sets up a fresh, empty ToolKart database for India.
 *
 *   npm run seed -w server
 *
 * Run it once, on an empty database, with the dev server stopped.
 * It refuses to run if zones already exist, so it can't create duplicates.
 *
 * What it does:
 *   1. Runs the database migrations (creates the tables).
 *   2. Creates the India zone, GST tax categories and rates, and placeholder
 *      shipping and payment methods (india-initial-data.ts).
 *   3. Sets the default channel to INR with GST-inclusive prices.
 */
import {
    bootstrap,
    ChannelService,
    CurrencyCode,
    RequestContextService,
    runMigrations,
    TransactionalConnection,
    Zone,
} from '@vendure/core';
import { populate } from '@vendure/core/cli';
import { config } from '../vendure-config';
import { indiaInitialData } from './india-initial-data';

// A separate port so this can't clash with a dev server that is still running.
const seedConfig = { ...config, apiOptions: { ...config.apiOptions, port: 3099 } };

async function main() {
    await runMigrations(seedConfig);

    // Refuse to run on a database that has already been set up.
    const check = await bootstrap(seedConfig);
    const zoneCount = await check.get(TransactionalConnection).rawConnection.getRepository(Zone).count();
    await check.close();
    if (zoneCount > 0) {
        console.error(
            `\nThis database already has ${zoneCount} zone(s), so it has been set up before.\n` +
                'To start fresh: stop the dev server, delete apps/server/vendure.sqlite, and run this again.\n',
        );
        process.exit(1);
    }

    const app = await populate(() => bootstrap(seedConfig), indiaInitialData);

    const ctx = await app.get(RequestContextService).create({ apiType: 'admin' });
    const channelService = app.get(ChannelService);
    const channel = await channelService.getDefaultChannel(ctx);
    await channelService.update(ctx, {
        id: channel.id,
        defaultCurrencyCode: CurrencyCode.INR,
        availableCurrencyCodes: [CurrencyCode.INR],
        pricesIncludeTax: true,
    });

    const updated = await channelService.getDefaultChannel(ctx);
    console.log(
        `\nSeed complete: currency ${updated.defaultCurrencyCode}, ` +
            `prices include tax: ${updated.pricesIncludeTax}, ` +
            `tax zone: ${updated.defaultTaxZone?.name}, shipping zone: ${updated.defaultShippingZone?.name}\n`,
    );
    await app.close();
    process.exit(0);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
