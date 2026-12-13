const BasePage = require('./BasePage');
class BooksPage extends BasePage {
    constructor(page) {
        super(page);

        this.booksLink = page.getByRole('link', {name: 'Books',exact: true}).first();

      this.bookTitles = page.locator('.product-grid .product-item h2 a');
    }

    async navigateToHome() {
        await this.navigate('https://demowebshop.tricentis.com/');
    }

    async openBooks() {
        await this.booksLink.click();
    }

    async getBookNames() {
    await this.bookTitles.first().waitFor({ state: 'visible' });
    return await this.bookTitles.allTextContents();
}
}

module.exports = BooksPage;
