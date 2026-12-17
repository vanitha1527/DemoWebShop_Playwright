
const BasePage = require('./BasePage');

class ComputersPage extends BasePage {
    constructor(page) {
        super(page);

        this.computersLink = page.getByRole('link', { name: 'Computers',exact: true  }).first();

        this.notebooksLink = page.getByRole('link', { name: 'Notebooks',  exact: true}).first();

        this.products = page.locator('.product-item');
        this.productTitles = page.locator('.product-item h2');
    }

    async navigateToHome() {
        await this.navigate('https://demowebshop.tricentis.com/');
    }

    async clickComputers() {
    await this.computersLink.evaluate(element => element.click());
}
    async clickNotebooks() {
        await this.notebooksLink.click();
    }
}

module.exports = ComputersPage;
