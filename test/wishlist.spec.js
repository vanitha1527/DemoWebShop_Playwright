const { test, expect } = require('@playwright/test');
const WishlistPage = require('../pages/wishlist');
const { AddProductToWishlistHelper} = require('./helper');
test('Add a product to wishlist', async ({ page }) => {

    const wishlistPage = new WishlistPage(page);

    await AddProductToWishlistHelper(wishlistPage);

    // Step 5: Verify product in wishlist
    await expect(
    page.getByRole('link', {name: '3rd Album',exact: true  })).toBeVisible();
});
