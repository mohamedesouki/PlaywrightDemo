# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginHajj.test.ts >> Login to the portal with ID Typescript @local - 1545454654
- Location: tests\LoginHajj.test.ts:24:5

# Error details

```
Test timeout of 180000ms exceeded.
```

```
Error: locator.check: Test timeout of 180000ms exceeded.
Call log:
  - waiting for locator('div.field-radiobutton').filter({ has: locator('label').filter({ hasText: 'Login with Nafath' }) }).locator('input[type="radio"]')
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
    328 × waiting for element to be visible, enabled and stable
        - element is not visible
      - retrying click action
        - waiting 500ms
    - waiting for element to be visible, enabled and stable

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
  31  |         this.idRadio =   page.locator('div.field-radiobutton')
  32  |     .filter({
  33  |         has: page.locator('label', { hasText: 'Login with Nafath' })
  34  |     })
  35  |     .locator('input[type="radio"]');
  36  |     }
  37  | 
  38  |     async navigateToLoginPage() : Promise<void> {
  39  |         await this.page.goto(this.url);
  40  |         await this.page.waitForLoadState('networkidle');
  41  |         await this.page.screenshot({ path: 'screenshots/login_page.png' });
  42  |         await this.signInBtn.first().click({
  43  |             force: true
  44  |         });
  45  |     }
  46  | 
  47  |     async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
  48  |         await this.email.fill(email);
  49  |         await this.password.fill(password);
  50  |         await this.signInLink.click();
  51  | 
  52  |         const otpDigits = otpCode.split('');
  53  |         if (otpDigits.length !== 4) {
  54  |             throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
  55  |         }
  56  | 
  57  |         await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
  58  |         for (let index = 0; index < otpDigits.length; index++) {
  59  |             await this.otpInputs.nth(index).fill(otpDigits[index]);
  60  |             await this.page.waitForTimeout(200);
  61  |         }
  62  | 
  63  |         await this.otpInputs.nth(otpDigits.length - 1).focus();
  64  |         await this.page.waitForTimeout(500);
  65  |         await this.page.keyboard.press('Enter');
  66  |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  67  |         await this.page.waitForTimeout(3000);
  68  |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  69  |     }
  70  | 
  71  |     async loginWithID(idValue: string) : Promise<void> {
  72  |         // Click the ID radio button
> 73  |         await this.idRadio.check();
      |                            ^ Error: locator.check: Test timeout of 180000ms exceeded.
  74  |         await this.page.waitForTimeout(500);
  75  | 
  76  |         // try a few common ID input selectors if placeholder differs
  77  |         let idLocator: Locator | null = this.id;
  78  |         const candidates: Locator[] = [
  79  |             this.page.getByPlaceholder('Enter ID'),
  80  |             this.page.getByPlaceholder('Enter National ID'),
  81  |             this.page.locator('input[name="id"]'),
  82  |             this.page.locator('input[id*="id"]')
  83  |         ];
  84  | 
  85  |         for (const cand of candidates) {
  86  |             try {
  87  |                 if (await cand.count() > 0) {
  88  |                     idLocator = cand;
  89  |                     break;
  90  |                 }
  91  |             } catch (e) {
  92  |                 // ignore and try next
  93  |             }
  94  |         }
  95  | 
  96  |         if (!idLocator) {
  97  |             throw new Error('ID input not found on login page');
  98  |         }
  99  | 
  100 |         await idLocator.fill(idValue);
  101 |         await this.signInLink.click();
  102 | 
  103 |         // No OTP flow: wait for page to load and dashboard URL
  104 |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  105 |         await this.page.waitForTimeout(3000);
  106 |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  107 |     }
  108 |     async verifyLoginSuccess() : Promise<void> {
  109 |         await expect(this.page.url()).toContain('protected/moh/dashboard/requestsDashboard');
  110 |     }
  111 | }
```