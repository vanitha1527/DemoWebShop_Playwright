async function Registrationhelper(page, registrationData) {
    const gender = page.locator(
        registrationData.gender === 'Male'
            ? '#gender-male'
            : '#gender-female'
    );

    await gender.check();
    await page.locator('#FirstName').fill(registrationData.firstName);
    await page.locator('#LastName').fill(registrationData.lastName);
    await page.locator('#Email').fill(registrationData.email);
    await page.locator('#Password').fill(registrationData.password);
    await page.locator('#ConfirmPassword').fill(registrationData.confirmPassword);

    await page.getByRole('button', { name: 'Register' }).click();
}

async function RegistrationMandatoryHelper(page) {
    await page.getByRole('button', { name: 'Register' }).click();
}

// LOGIN HELPERS

async function Loginhelper(loginPage, email, password) {
    await loginPage.email.fill(email);
    await loginPage.password.fill(password);
    await loginPage.loginButton.click();
}

async function RememberMeHelper(loginPage, email, password) {
    await loginPage.rememberMe.check();
    await Loginhelper(loginPage, email, password);
}

async function InvalidLoginHelper(loginPage, email, password) {
    await Loginhelper(loginPage, email, password);
}

async function ForgotPasswordHelper(loginPage, email) {
    await loginPage.forgotPasswordLink.click();
    await loginPage.recoveryEmail.fill(email);
    await loginPage.recoverButton.click();
}

async function LogoutHelper(loginPage) {
    await loginPage.logoutButton.click();
}

// SEARCH HELPER

async function SearchHelper(searchPage, productName) {
    await searchPage.searchInput.fill(productName);
    await searchPage.searchButton.click();
}
async function NavigateToNotebooksHelper(computersPage) {
    await computersPage.clickComputers();
    await computersPage.clickNotebooks();
}

async function AddBlueJeansToCartHelper(page, cartPage) {

    // Directly navigate to Apparel & Shoes category
    await page.goto(
        'https://demowebshop.tricentis.com/apparel-shoes',
        { waitUntil: 'domcontentloaded' }
    );

    // Open Blue Jeans product
    await page.getByRole('link', {name: 'Blue Jeans',exact: true }).click();

    // Add product to cart
    await cartPage.addProductToCart();

    // Open shopping cart
    await cartPage.openShoppingCart();

    // Update quantity
    await cartPage.updateProductQuantity('2');

    // Proceed to checkout
    await cartPage.proceedToCheckout();
}

async function AddProductToWishlistHelper(wishlistPage, productName) {
    await wishlistPage.navigateToHome();
    await wishlistPage.openProduct(productName);
    await wishlistPage.addProductToWishlist();
    await wishlistPage.openWishlist();
}
async function PrintBookNamesHelper(booksPage) {
    await booksPage.navigateToHome();
    await booksPage.openBooks();

    const bookNames = await booksPage.getBookNames();

    console.log('Available Book Names:');

    bookNames.forEach((name, index) => {
        console.log(`${index + 1}. ${name.trim()}`);
    });

    return bookNames;
}

// EXPORT ALL HELPERS

module.exports = {
    Registrationhelper,
    RegistrationMandatoryHelper,
    Loginhelper,
    RememberMeHelper,
    InvalidLoginHelper,
    ForgotPasswordHelper,
    LogoutHelper,
    SearchHelper,
    NavigateToNotebooksHelper,
    AddBlueJeansToCartHelper,
    AddProductToWishlistHelper,
    PrintBookNamesHelper
};
