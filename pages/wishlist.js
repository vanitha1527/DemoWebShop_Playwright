const BasePage = require('./BasePage');
class WishlistPage extends BasePage {
    constructor(page) {
        super(page);

        this.digitalDownloadsLink = page.getByRole('link', {name: 'Digital downloads',  exact: true}).first();

        this.albumLink = page.getByRole('link', { name: '3rd Album', exact: true});

        this.addToWishlistButton = page.getByRole('button', {name: /add to wishlist/i});

        this.wishlistLink = page.locator('a[href="/wishlist"]').first();

        this.wishlistItems = page.locator('.cart-item-row');
    }

    async navigateToHome() {
        await this.navigate('https://demowebshop.tricentis.com/');
    }
async openProduct() {
    await this.navigate(
        'https://demowebshop.tricentis.com/digital-downloads'
    );

    await this.albumLink.click();
}

    async addProductToWishlist() {
        await this.addToWishlistButton.click();
    }

    async openWishlist() {
        await this.wishlistLink.click();
    }
}

module.exports = WishlistPage;
