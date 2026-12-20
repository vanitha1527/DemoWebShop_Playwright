

const { test, expect } = require('../fixtures/customFixture');
const ComputersPage = require('../pages/computers');
const { NavigateToNotebooksHelper } = require('./helper');

test('Verify Computers and Notebooks module', async ({ page }) => {

    const computersPage = new ComputersPage(page);

    // Step 1: Open home page
    await computersPage.navigateToHome();

    // Step 2: Navigate to Notebooks
    await NavigateToNotebooksHelper(computersPage);

    // Step 3: Verify Notebooks URL
    await expect(page).toHaveURL(/notebooks/);

    // Step 4: Verify products are displayed
    await expect(computersPage.products.first()).toBeVisible();

    // Step 5: Verify all product titles
    const count = await computersPage.productTitles.count();

    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
        await expect(computersPage.productTitles.nth(i)).toBeVisible();
    }

    console.log('Notebook product count:', count);
});
