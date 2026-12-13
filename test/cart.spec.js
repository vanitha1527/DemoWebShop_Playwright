

const { test, expect } = require('@playwright/test');
const CartPage = require('../pages/cart');
const LoginPage = require('../pages/login');

const {
    Loginhelper,
    AddBlueJeansToCartHelper
} = require('./helper');

test('Blue Jeans Add to Cart and Checkout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Login
    await loginPage.navigateToLogin();

    const email = 'Vanitha1527@gmail.com';
    const password = 'Test@12345';

    await Loginhelper(loginPage, email, password);

    // Step 2: Add Blue Jeans and proceed to Checkout
    await AddBlueJeansToCartHelper(page, cartPage);

    await expect(page).toHaveURL(/checkout/);

    // Step 3: Fill Billing Address
    await cartPage.fillBillingAddress({
        firstName: 'Vanitha',
        lastName: 'S',
        email: email,
        company: 'ABC Technologies',
        city: 'Chennai',
        address1: 'Anna Nagar',
        address2: '',
        zipCode: '600040',
        phone: '9876543210'
    });

    console.log(await page.locator('body').innerText());

});
