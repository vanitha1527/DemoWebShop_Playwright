const { test, expect } = require('../fixtures/customFixture');

const SearchPage = require('../pages/search');
const { SearchHelper } = require('./helper');

test.describe('Search Module', () => {

    let searchPage;

    test.beforeEach(async ({ page }) => {
        searchPage = new SearchPage(page);
        await searchPage.navigateToHome();
    });

    // Valid Search
    test('Search Gift Card and verify products', async ({ page, searchData }) => {

        await SearchHelper(searchPage, searchData.giftCardSearch);

        await expect(page).toHaveURL(/search/);
        await expect(searchPage.products.first()).toBeVisible();

        const productCount = await searchPage.productTitles.count();

        expect(productCount).toBeGreaterThan(0);

        for (let i = 0; i < productCount; i++) {
            await expect(searchPage.productTitles.nth(i))
                .toContainText(/gift card/i);
        }

        console.log('Gift Card search verified successfully');
    });

    // Invalid Search
    test('Search invalid product and verify no results', async ({ page, searchData }) => {

        await SearchHelper(searchPage, searchData.invalidSearch);

        await expect(page).toHaveURL(/search/);
        await expect(searchPage.noResultsMessage).toBeVisible();

        console.log('No products found message verified successfully');
    });

});
