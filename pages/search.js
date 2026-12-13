
const BasePage = require('./BasePage');

class SearchPage extends BasePage {
    constructor(page) {
        super(page);

        this.searchInput = page.locator('#small-searchterms');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.products = page.locator('.product-item');
        this.productTitles = page.locator('.product-item h2');

        this.noResultsMessage = page.getByText(
            'No products were found that matched your criteria.',
            { exact: true }
        );
    } // constructor closed

    async navigateToHome() {
        await this.navigate('https://demowebshop.tricentis.com/');
    }

    async searchProduct(productName) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }
}

module.exports = SearchPage;