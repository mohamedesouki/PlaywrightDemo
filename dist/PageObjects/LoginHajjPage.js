"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginHajjPage = void 0;
const test_1 = require("@playwright/test");
class LoginHajjPage {
    constructor(page) {
        this.url = "https://masar-qa.haj.gov.sa/landing";
        this.page = page;
        this.email = page.getByPlaceholder('Enter Email');
        this.password = page.getByPlaceholder('Enter Password');
        this.signInBtn = page.locator("text=Sign In");
        this.card = page.locator('h2:has-text("Sign in to your account")');
        this.signInLink = page.getByRole('link', { name: 'Sign In' });
    }
    async navigateToLoginPage() {
        await this.page.goto(this.url);
        await this.signInBtn.click();
    }
    async loginToPortal(email, password) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signInLink.click();
        await this.page.waitForTimeout(3000);
        await this.page.pause();
    }
    async verifyLoginSuccess() {
        await (0, test_1.expect)(this.page.locator('h2:has-text("Sign in to your account")')).toBeVisible();
    }
}
exports.LoginHajjPage = LoginHajjPage;
