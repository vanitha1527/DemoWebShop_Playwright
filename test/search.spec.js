
const { test, expect } = require('@playwright/test');

const SearchPage = require('../pages/search');
const { SearchHelper } = require('./helper');

test.describe('Search Module', () => {

    let searchPage;

    test.beforeEach(async ({ page }) => {
        searchPage = new SearchPage(page);
        await searchPage.navigateToHome();
    });

   test('Search Gift Card and verify products', async ({ page }) => {

    await SearchHelper(searchPage, 'gift card');

    // Search results URL verification
    await expect(page).toHaveURL(/search/);

    // Products are displayed
    await expect(searchPage.products.first()).toBeVisible();

    // Verify product names contain Gift Card
    const productCount = await searchPage.productTitles.count();

    expect(productCount).toBeGreaterThan(0);

    for (let i = 0; i < productCount; i++) {
        await expect(searchPage.productTitles.nth(i))
            .toContainText(/gift card/i);
    }

    console.log('Gift Card search results verified successfully');
});

test.only('Search invalid product and verify no results', async ({ page }) => {

    await SearchHelper(searchPage, 'phones');

    await expect(page).toHaveURL(/search/);

    await expect(searchPage.noResultsMessage).toBeVisible();

    console.log('No products found message verified successfully');
});
});
