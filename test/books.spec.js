const { test, expect } = require('../fixtures/customFixture');
const BooksPage = require('../pages/books');
const { PrintBookNamesHelper } = require('./helper');

test('Verify Books and Print Book Names', async ({ page }) => {

    const booksPage = new BooksPage(page);

    const bookNames = await PrintBookNamesHelper(booksPage);

    expect(bookNames.length).toBeGreaterThan(0);

});
