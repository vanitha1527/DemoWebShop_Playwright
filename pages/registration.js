
const BasePage = require('./BasePage');

class RegistrationPage extends BasePage {

    constructor(page) {
        super(page);

        this.genderMale = page.locator('#gender-male');
        this.genderFemale = page.locator('#gender-female');

        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');

        this.registerButton = page.getByRole('button', {
            name: 'Register'
        });

        this.successMessage = page.locator('.result');
        this.errorMessages = page.locator('.field-validation-error');
        this.validationSummary = page.locator('.validation-summary-errors');
    }

    async navigateToRegister() {
        await this.navigate(
            'https://demowebshop.tricentis.com/register'
        );
    }

    async selectGender(gender) {
        if (gender === 'Male') {
            await this.genderMale.check();
        } else {
            await this.genderFemale.check();
        }
    }

    async fillRegistrationForm(data) {
        await this.selectGender(data.gender);
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.confirmPassword);
    }

    async clickRegister() {
        await this.registerButton.click();
    }
}

module.exports = RegistrationPage;

