const { test, expect } = require('../fixtures/customFixture');
const WishlistPage = require('../pages/wishlist');
const { AddProductToWishlistHelper } = require('./helper');

test('Add a product to wishlist', async ({ page, wishlistData }) => {

    const wishlistPage = new WishlistPage(page);

    // Add Excel product to Wishlist
    await AddProductToWishlistHelper(
        wishlistPage,
        wishlistData.product
    );

    // Verify product in Wishlist
    await expect(
        page.getByRole('link', {
            name: wishlistData.product,
            exact: true
        })
    ).toBeVisible();

});
