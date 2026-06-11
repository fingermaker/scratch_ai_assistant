import storage from '../../../src/lib/storage';

describe('storage', () => {
    test('uses the Scratch CDN asset host by default', () => {
        expect(storage.getAssetGetConfig({
            assetId: 'abc123',
            dataFormat: 'svg'
        })).toBe('https://cdn.assets.scratch.mit.edu/internalapi/asset/abc123.svg/get/');
    });

    test('registers official asset host fallbacks', () => {
        const storeCount = storage.webHelper.stores.length;
        storage.addOfficialScratchWebStores();
        const newStores = storage.webHelper.stores.slice(storeCount);
        const asset = {
            assetId: 'abc123',
            dataFormat: 'svg'
        };
        const urls = newStores
            .filter(store => store.types.indexOf(storage.AssetType.ImageVector.name) !== -1)
            .map(store => store.get(asset))
            .filter(Boolean);

        expect(urls).toContain('https://assets.scratch.mit.edu/internalapi/asset/abc123.svg/get/');
    });
});
