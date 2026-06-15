import {Page,type Locator,expect} from "@playwright/test";





export class LoginHajjPage {

    url : string = "https://masar-dev.haj.gov.sa/";
    email : Locator;
    idField : Locator;
    password : Locator;
    signInBtn : Locator;
    signInLink : Locator;
    card : Locator;
    otpInputs : Locator;
    idRadio : Locator;
    page : Page;



    constructor(page: Page) {
        this.page = page;
        this.email = page.getByPlaceholder('Enter Email');
        this.idField = page.locator('input[type="text"]');
        this.password = page.getByPlaceholder('Enter Password');
        this.signInBtn = page.locator('a[href="/pub/login"]');
        this.card = page.locator('h2:has-text("Sign in to your account")'); 
        this.signInLink = page.getByRole('button', { name: 'Sign In' });
        this.otpInputs = page.locator('input.otp-input');
        this.idRadio =   page.getByText('Login with Nafath');
    }

    async navigateToLoginPage() : Promise<void> {
        await this.page.goto(this.url);
        await this.page.waitForLoadState('networkidle');
        await this.page.screenshot({ path: 'screenshots/login_page.png' });
        await this.signInBtn.first().click({
            force: true
        });
    }

    async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signInLink.click();

        const otpDigits = otpCode.split('');
        if (otpDigits.length !== 4) {
            throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
        }

        await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
        for (let index = 0; index < otpDigits.length; index++) {
            await this.otpInputs.nth(index).fill(otpDigits[index]);
            await this.page.waitForTimeout(200);
        }

        await this.otpInputs.nth(otpDigits.length - 1).focus();
        await this.page.waitForTimeout(500);
        await this.page.keyboard.press('Enter');
        await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
        await this.page.waitForTimeout(3000);
        await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
    }

    async loginWithID(idValue: string) : Promise<void> {
        // Click the ID radio button
        await this.idRadio.click();
        await this.page.waitForTimeout(500);

        await this.idField.waitFor({ state: 'visible', timeout: 1000 });

        await this.idField.fill(idValue);
        await this.signInLink.click();

        await this.page.waitForTimeout(6000);
      
    }
    async verifyLoginSuccess() : Promise<void> {
        await expect(this.page.url()).toContain('dashboard/');
    }
}