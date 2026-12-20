const { test, expect } = require('../fixtures/customFixture');

const CartPage = require('../pages/cart');
const LoginPage = require('../pages/login');

const {
    Loginhelper,
    AddBlueJeansToCartHelper
} = require('./helper');

test('Blue Jeans Add to Cart and Checkout', async ({
    page,
    loginData,
    cartData
}) => {

    const loginPage = new LoginPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Verify Excel Cart Data
    expect(cartData.product).toBe('Blue Jeans');

    // Step 2: Login using Excel Data
    await loginPage.navigateToLogin();

    await Loginhelper(
        loginPage,
        loginData.email,
        loginData.password
    );

    // Step 3: Add Blue Jeans to Cart
    await AddBlueJeansToCartHelper(page, cartPage);

    // Step 4: Verify Checkout Page
    await expect(page).toHaveURL(/checkout/);

    // Step 5: Fill Billing Address
   await cartPage.fillBillingAddress({

    firstName: cartData.firstName,
    lastName: cartData.lastName,
    email: cartData.email,
    company: cartData.company,
    city: cartData.city,
    address1: cartData.address1,
    address2: '',
    zipCode: cartData.zipCode,
    phone: cartData.phone

});

    console.log('Billing Address Filled Successfully');

   await expect(page).toHaveURL(/checkout/);

console.log('Checkout page verified successfully');
});
