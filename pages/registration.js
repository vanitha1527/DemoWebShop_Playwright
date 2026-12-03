class RegistrationPage {

    constructor(page) {
        this.page = page;

        this.femaleRadio = page.locator('#gender-female');
        this.maleRadio = page.locator('#gender-male');
        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');
        this.successMessage = page.locator('.result');
    }

    async navigateToRegister() {
        await this.page.goto('https://demowebshop.tricentis.com/register');
    }

    async register(data) {

        if (data.gender === 'Female') {
            await this.femaleRadio.check();
        } else {
            await this.maleRadio.check();
        }

        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.confirmPassword);

        await this.registerButton.click();
    }
}

module.exports = RegistrationPage;
