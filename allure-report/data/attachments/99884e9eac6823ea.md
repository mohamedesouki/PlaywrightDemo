# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginHajj.test.ts >> Login to the portal with ID Typescript @local - 9876543210
- Location: tests\LoginHajj.test.ts:24:5

# Error details

```
Test timeout of 180000ms exceeded.
```

```
Error: locator.click: Test timeout of 180000ms exceeded.
Call log:
  - waiting for locator('#loginNafath')
    - locator resolved to <input type="radio" value="nafath" id="loginNafath" name="loginType" aria-checked="false" data-pc-section="hiddenInput"/>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    301 × waiting for element to be visible, enabled and stable
        - element is not visible
      - retrying click action
        - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic "Accessibility Menu":
    - button "Accessibility Menu" [ref=e3] [cursor=pointer]
  - generic [ref=e6]:
    - generic [ref=e7]:
      - text:  
      - generic [ref=e8]:
        - generic [ref=e11]:
          - generic [ref=e12]:
            - link [ref=e13] [cursor=pointer]:
              - /url: /
              - img [ref=e14]
            - heading "Sign in to your account" [level=2] [ref=e15]
          - generic [ref=e16]:
            - generic [ref=e17]:
              - generic [ref=e20] [cursor=pointer]:
                - radio "Login using email" [checked]
              - generic [ref=e23]: Login using email
            - generic [ref=e24]:
              - generic [ref=e27] [cursor=pointer]:
                - radio "Login with Nafath"
              - generic [ref=e29]: Login with Nafath
          - generic [ref=e33]:
            - generic [ref=e36]:
              - generic [ref=e37]: Email *
              - textbox "Enter Email" [ref=e39]
            - generic [ref=e40]:
              - generic [ref=e41]: Password *
              - generic [ref=e43]:
                - textbox "Enter Password" [ref=e44]
                - img [ref=e46]
            - generic [ref=e49] [cursor=pointer]: Forgot Password ?
            - generic [ref=e51] [cursor=pointer]: Reactivating Account
            - button "Sign In" [ref=e52] [cursor=pointer]:
              - generic [ref=e53]: Sign In
          - separator [ref=e54]
          - paragraph [ref=e55]: You don’t have an account yet?
          - paragraph [ref=e56] [cursor=pointer]: Register as New User
          - paragraph [ref=e57] [cursor=pointer]: Send Activation Link
        - generic [ref=e59]:
          - button "ع" [ref=e61] [cursor=pointer]:
            - button "ع" [ref=e64]:
              - generic [ref=e65]: ع
              - img [ref=e66]
          - generic [ref=e69]:
            - heading "Your Portal to Serve Pilgrims" [level=4] [ref=e70]:
              - text: Your Portal to Serve
              - text: Pilgrims
            - list [ref=e71]:
              - listitem [ref=e72]:
                - img [ref=e73]
                - text: Effective registration management
              - listitem [ref=e76]:
                - img [ref=e77]
                - text: Easy access to information
              - listitem [ref=e80]:
                - img [ref=e81]
                - text: Personalized logistical support
    - button [ref=e85] [cursor=pointer]:
      - img [ref=e86]
    - generic:  
```

# Test source

```ts
  1   | import {Page,type Locator,expect} from "@playwright/test";
  2   | 
  3   | 
  4   | 
  5   | 
  6   | 
  7   | export class LoginHajjPage {
  8   | 
  9   |     url : string = "https://masar-dev.haj.gov.sa/";
  10  |     email : Locator;
  11  |     id : Locator;
  12  |     password : Locator;
  13  |     signInBtn : Locator;
  14  |     signInLink : Locator;
  15  |     card : Locator;
  16  |     otpInputs : Locator;
  17  |     idRadio : Locator;
  18  |     page : Page;
  19  | 
  20  | 
  21  | 
  22  |     constructor(page: Page) {
  23  |         this.page = page;
  24  |         this.email = page.getByPlaceholder('Enter Email');
  25  |         this.id = page.getByPlaceholder('Enter ID');
  26  |         this.password = page.getByPlaceholder('Enter Password');
  27  |         this.signInBtn = page.locator('a[href="/pub/login"]');
  28  |         this.card = page.locator('h2:has-text("Sign in to your account")'); 
  29  |         this.signInLink = page.getByRole('button', { name: 'Sign In' });
  30  |         this.otpInputs = page.locator('input.otp-input');
  31  |         this.idRadio = page.locator('#loginNafath');
  32  |     }
  33  | 
  34  |     async navigateToLoginPage() : Promise<void> {
  35  |         await this.page.goto(this.url);
  36  |         await this.page.waitForLoadState('networkidle');
  37  |         await this.page.screenshot({ path: 'screenshots/login_page.png' });
  38  |         await this.signInBtn.first().click({
  39  |             force: true
  40  |         });
  41  |     }
  42  | 
  43  |     async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
  44  |         await this.email.fill(email);
  45  |         await this.password.fill(password);
  46  |         await this.signInLink.click();
  47  | 
  48  |         const otpDigits = otpCode.split('');
  49  |         if (otpDigits.length !== 4) {
  50  |             throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
  51  |         }
  52  | 
  53  |         await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
  54  |         for (let index = 0; index < otpDigits.length; index++) {
  55  |             await this.otpInputs.nth(index).fill(otpDigits[index]);
  56  |             await this.page.waitForTimeout(200);
  57  |         }
  58  | 
  59  |         await this.otpInputs.nth(otpDigits.length - 1).focus();
  60  |         await this.page.waitForTimeout(500);
  61  |         await this.page.keyboard.press('Enter');
  62  |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  63  |         await this.page.waitForTimeout(3000);
  64  |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  65  |     }
  66  | 
  67  |     async loginWithID(idValue: string) : Promise<void> {
  68  |         // Click the ID radio button
> 69  |         await this.idRadio.click();
      |                            ^ Error: locator.click: Test timeout of 180000ms exceeded.
  70  |         await this.page.waitForTimeout(500);
  71  | 
  72  |         // try a few common ID input selectors if placeholder differs
  73  |         let idLocator: Locator | null = this.id;
  74  |         const candidates: Locator[] = [
  75  |             this.page.getByPlaceholder('Enter ID'),
  76  |             this.page.getByPlaceholder('Enter National ID'),
  77  |             this.page.locator('input[name="id"]'),
  78  |             this.page.locator('input[id*="id"]')
  79  |         ];
  80  | 
  81  |         for (const cand of candidates) {
  82  |             try {
  83  |                 if (await cand.count() > 0) {
  84  |                     idLocator = cand;
  85  |                     break;
  86  |                 }
  87  |             } catch (e) {
  88  |                 // ignore and try next
  89  |             }
  90  |         }
  91  | 
  92  |         if (!idLocator) {
  93  |             throw new Error('ID input not found on login page');
  94  |         }
  95  | 
  96  |         await idLocator.fill(idValue);
  97  |         await this.signInLink.click();
  98  | 
  99  |         // No OTP flow: wait for page to load and dashboard URL
  100 |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  101 |         await this.page.waitForTimeout(3000);
  102 |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  103 |     }
  104 |     async verifyLoginSuccess() : Promise<void> {
  105 |         await expect(this.page.url()).toContain('protected/moh/dashboard/requestsDashboard');
  106 |     }
  107 | }
```