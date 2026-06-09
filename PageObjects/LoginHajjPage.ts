import {Page,type Locator,expect} from "@playwright/test";



export class LoginHajjPage {

    url : string = "https://masar-qa.haj.gov.sa/landing";
    email : Locator;
    password : Locator;
    signInBtn : Locator;
    signInLink : Locator;
    card : Locator;
    page : Page;



    constructor(page: Page) {
        this.page = page;
        this.email = page.getByPlaceholder('Enter Email');
        this.password = page.getByPlaceholder('Enter Password');
        this.signInBtn = page.getByRole('link', { name: 'Sign In' });
        this.card = page.locator('h2:has-text("Sign in to your account")'); 
        this.signInLink = page.getByRole('button', { name: 'Sign In' });
    }

    async navigateToLoginPage() : Promise<void> {
        await this.page.goto(this.url);
        await this.signInBtn.click();
    }

    async loginToPortal(email: string, password: string) : Promise<void> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signInLink.click();
        await this.page.waitForTimeout(3000);
        await this.page.pause();
    }

    async verifyLoginSuccess() : Promise<void> {
        await expect(this.page.locator('h2:has-text("Sign in to your account")')).toBeVisible();
    }
}