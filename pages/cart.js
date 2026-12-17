class CartPage {
constructor(page) {
        this.page = page;

        this.addToCartButton = page.getByRole('button', {
            name: 'Add to cart'
        });

        this.shoppingCartLink = page.getByRole('link', {
            name: 'Shopping cart',
            exact: true
        });

        this.cartItems = page.locator('.cart-item-row');

        this.quantityInput = page.locator('.qty-input');

        this.updateCartButton = page.getByRole('button', {
            name: 'Update shopping cart'
        });
        this.termsCheckbox = page.locator('#termsofservice');

       this.checkoutButton = page.getByRole('button', {name: 'Checkout'});

        this.removeCheckbox = page.getByRole('checkbox', {
            name: /remove/i
        });

        
        // Gift Card locators
        this.recipientName = page.getByRole('textbox', {
            name: "Recipient's Name:"
        });

        this.recipientEmail = page.getByRole('textbox', {
            name: "Recipient's Email:"
        });

        this.senderName = page.getByRole('textbox', {
            name: 'Your Name:'
        });

        this.senderEmail = page.getByRole('textbox', {
            name: 'Your Email:'
        });

        this.message = page.getByRole('textbox', {
            name: 'Message:'
        });
// Billing Address locators
this.firstName = page.locator('#BillingNewAddress_FirstName');
this.lastName = page.locator('#BillingNewAddress_LastName');
this.email = page.locator('#BillingNewAddress_Email');
this.company = page.locator('#BillingNewAddress_Company');
this.country = page.locator('#BillingNewAddress_CountryId');
this.city = page.locator('#BillingNewAddress_City');
this.address1 = page.locator('#BillingNewAddress_Address1');
this.address2 = page.locator('#BillingNewAddress_Address2');
this.zipCode = page.locator('#BillingNewAddress_ZipPostalCode');
this.phone = page.locator('#BillingNewAddress_PhoneNumber');

this.billingContinue = page.locator('#billing-buttons-container').getByRole('button', { name: 'Continue' });
    }

    async addProductToCart() {
        await this.addToCartButton.first().click();
    }

    async openShoppingCart() {
        await this.shoppingCartLink.click();
    }
async proceedToCheckout() {
    await this.termsCheckbox.check();
    await this.checkoutButton.click();
}
    async verifyProductInCart() {
        return await this.cartItems.count();
    }

    async updateProductQuantity(quantity) {
        await this.quantityInput.first().fill(quantity);
        await this.updateCartButton.click();
    }

    
async openGiftCards() {
    await this.page.goto('https://demowebshop.tricentis.com/');

    await this.page.getByRole('link', { name: 'Gift Cards', exact: true}).first().click();
}
 async selectVirtualGiftCard() {
    await this.page.getByRole('heading', { name: '$5 Virtual Gift Card' }).waitFor({ state: 'visible' });
}

    async enterGiftCardDetails(data) {
        await this.recipientName.fill(data.recipientName);
        await this.recipientEmail.fill(data.recipientEmail);
        await this.senderName.fill(data.senderName);
        await this.senderEmail.fill(data.senderEmail);
        await this.message.fill(data.message);
    }
   
async fillBillingAddress(data) {

    const addressDropdown = this.page.locator('#billing-address-select');

    if (await addressDropdown.isVisible()) {
        const selectedAddress = await addressDropdown
            .locator('option:checked')
            .textContent();

        if (selectedAddress && !selectedAddress.includes('New Address')) {
            await this.billingContinue.click();
            return;
        }

        await addressDropdown.selectOption({ label: 'New Address' });
    }

    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.company.fill(data.company);
    await this.country.selectOption({ label: 'India' });
    await this.city.fill(data.city);
    await this.address1.fill(data.address1);
    await this.address2.fill(data.address2);
    await this.zipCode.fill(data.zipCode);
    await this.phone.fill(data.phone);

    await this.billingContinue.click();
}


    async addGiftCard() {
        await this.addToCartButton.first().click();
    }
}

module.exports = CartPage;
