# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginHajj.test.ts >> Login to the portal with Typescript @local
- Location: tests\LoginHajj.test.ts:7:5

# Error details

```
Test timeout of 180000ms exceeded.
```

```
Error: locator.click: Test timeout of 180000ms exceeded.
Call log:
  - waiting for locator('a[href="/pub/login"]').first()

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic "Accessibility Menu":
    - button "Accessibility Menu" [ref=e3] [cursor=pointer]
```

# Test source

```ts
  1  | import {Page,type Locator,expect} from "@playwright/test";
  2  | 
  3  | 
  4  | 
  5  | 
  6  | 
  7  | export class LoginHajjPage {
  8  | 
  9  |     url : string = "https://masar-qa.haj.gov.sa/landing";
  10 |     email : Locator;
  11 |     password : Locator;
  12 |     signInBtn : Locator;
  13 |     signInLink : Locator;
  14 |     card : Locator;
  15 |     otpInputs : Locator;
  16 |     page : Page;
  17 | 
  18 | 
  19 | 
  20 |     constructor(page: Page) {
  21 |         this.page = page;
  22 |         this.email = page.getByPlaceholder('Enter Email');
  23 |         this.password = page.getByPlaceholder('Enter Password');
  24 |         this.signInBtn = page.locator('a[href="/pub/login"]');
  25 |         this.card = page.locator('h2:has-text("Sign in to your account")'); 
  26 |         this.signInLink = page.getByRole('button', { name: 'Sign In' });
  27 |         this.otpInputs = page.locator('input.otp-input');
  28 |     }
  29 | 
  30 |     async navigateToLoginPage() : Promise<void> {
  31 |         await this.page.goto(this.url);
  32 |         await this.page.waitForLoadState('networkidle');
  33 |         await this.page.screenshot({ path: 'screenshots/login_page.png' });
> 34 |         await this.signInBtn.first().click({
     |                                      ^ Error: locator.click: Test timeout of 180000ms exceeded.
  35 |             force: true
  36 |         });
  37 |     }
  38 | 
  39 |     async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
  40 |         await this.email.fill(email);
  41 |         await this.password.fill(password);
  42 |         await this.signInLink.click();
  43 | 
  44 |         const otpDigits = otpCode.split('');
  45 |         if (otpDigits.length !== 4) {
  46 |             throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
  47 |         }
  48 | 
  49 |         await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
  50 |         for (let index = 0; index < otpDigits.length; index++) {
  51 |             await this.otpInputs.nth(index).fill(otpDigits[index]);
  52 |             await this.page.waitForTimeout(200);
  53 |         }
  54 | 
  55 |         await this.otpInputs.nth(otpDigits.length - 1).focus();
  56 |         await this.page.waitForTimeout(500);
  57 |         await this.page.keyboard.press('Enter');
  58 |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  59 |         await this.page.waitForTimeout(3000);
  60 |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  61 |     }
  62 | 
  63 |     async verifyLoginSuccess() : Promise<void> {
  64 |         await expect(this.page.url()).toContain('protected/moh/dashboard/requestsDashboard');
  65 |     }
  66 | }
```