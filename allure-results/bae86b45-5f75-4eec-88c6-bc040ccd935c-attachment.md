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
Error: page.waitForURL: Test timeout of 180000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
  navigated to "https://masar-dev.haj.gov.sa/protected/spc/dashboard/requestsDashboard"
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic "Accessibility Menu":
    - button "Accessibility Menu" [ref=e3] [cursor=pointer]
  - generic [ref=e6]:
    - generic [ref=e8]:
      - list [ref=e13]:
        - link [ref=e15] [cursor=pointer]:
          - /url: /
        - group [ref=e18]:
          - radio "MOH.GLOB-SETT.HAJJ" [checked] [ref=e19] [cursor=pointer]: Hajj
          - radio "MOH.GLOB-SETT.NUSUK_CARD" [ref=e20] [cursor=pointer]: Nusuk Card
          - radio "MOH.GLOB-SETT.NUSUK_GATEWAY" [ref=e21] [cursor=pointer]: Nusuk Gateway
        - list [ref=e23]:
          - generic [ref=e24]: Hajj List
          - text: 
          - listitem [ref=e26]:
            - generic [ref=e27] [cursor=pointer]:
              - generic [ref=e28]: 
              - generic [ref=e29]: Dashboard
              - generic [ref=e30]: 
            - list [ref=e31]:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e34]:
            - generic [ref=e35] [cursor=pointer]:
              - generic [ref=e36]: 
              - generic [ref=e37]: My information
              - generic [ref=e38]: 
            - list:
              - listitem:
                - text: 
                - list
          - text: 
          - listitem [ref=e41]:
            - generic [ref=e42] [cursor=pointer]:
              - generic [ref=e43]: 
              - generic [ref=e44]: Contracts
              - generic [ref=e45]: 
            - list:
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
                  - listitem:
                    - list
              - listitem:
                - list
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
                  - listitem:
                    - list
                  - listitem:
                    - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
                  - listitem:
                    - list
                  - listitem:
                    - list
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
                  - listitem:
                    - list
                  - listitem:
                    - list
          - text: 
          - listitem [ref=e48]:
            - generic [ref=e49] [cursor=pointer]:
              - generic [ref=e50]: 
              - generic [ref=e51]: Request List
              - generic [ref=e52]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e55]:
            - generic [ref=e56] [cursor=pointer]:
              - generic [ref=e57]: 
              - generic [ref=e58]: Local Pilgrims Management
              - generic [ref=e59]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e62]:
            - generic [ref=e63] [cursor=pointer]:
              - generic [ref=e64]: 
              - generic [ref=e65]: Camps
              - generic [ref=e66]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e69]:
            - generic [ref=e70] [cursor=pointer]:
              - generic [ref=e71]: 
              - generic [ref=e72]: Internal trip management
              - generic [ref=e73]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e76]:
            - generic [ref=e77] [cursor=pointer]:
              - generic [ref=e78]: 
              - generic [ref=e79]: Additional services
              - generic [ref=e80]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e83]:
            - generic [ref=e84] [cursor=pointer]:
              - generic [ref=e85]: 
              - generic [ref=e86]: Flights
              - generic [ref=e87]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e90]:
            - generic [ref=e91] [cursor=pointer]:
              - generic [ref=e92]: 
              - generic [ref=e93]: Transport
              - generic [ref=e94]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
          - text: 
          - listitem [ref=e97]:
            - generic [ref=e98] [cursor=pointer]:
              - generic [ref=e99]: 
              - generic [ref=e100]: Search for pilgrims’ data
              - generic [ref=e101]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e104]:
            - generic [ref=e105] [cursor=pointer]:
              - generic [ref=e106]: 
              - generic [ref=e107]: Compensation and Violations Management
              - generic [ref=e108]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e111]:
            - generic [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: 
              - generic [ref=e114]: Violations page
              - generic [ref=e115]: 
            - list:
              - listitem:
                - text: 
                - list
              - listitem:
                - text: 
                - list
          - text: 
          - listitem [ref=e118]:
            - generic [ref=e119] [cursor=pointer]:
              - generic [ref=e120]: 
              - generic [ref=e121]: Violations page
              - generic [ref=e122]: 
            - list:
              - listitem:
                - text: 
                - list
              - listitem:
                - text: 
                - list
          - text: 
          - listitem [ref=e125]:
            - generic [ref=e126] [cursor=pointer]:
              - generic [ref=e127]: 
              - generic [ref=e128]: Pilgrims and Groups
              - generic [ref=e129]: 
            - list:
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
              - listitem:
                - text: 
                - list:
                  - listitem:
                    - list
                  - listitem:
                    - list
          - text: 
          - listitem [ref=e132]:
            - generic [ref=e133] [cursor=pointer]:
              - generic [ref=e134]: 
              - generic [ref=e135]: Generalizations
              - generic [ref=e136]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e139]:
            - generic [ref=e140] [cursor=pointer]:
              - generic [ref=e141]: 
              - generic [ref=e142]: Users Management
              - generic [ref=e143]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e146]:
            - generic [ref=e147] [cursor=pointer]:
              - generic [ref=e148]: 
              - generic [ref=e149]: Tickets
              - generic [ref=e150]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e153]:
            - generic [ref=e154] [cursor=pointer]:
              - generic [ref=e155]: 
              - generic [ref=e156]: Services
              - generic [ref=e157]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e160]:
            - generic [ref=e161] [cursor=pointer]:
              - generic [ref=e162]: 
              - generic [ref=e163]: Company Information
              - generic [ref=e164]: 
            - list:
              - listitem:
                - text: 
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e167]:
            - generic [ref=e168] [cursor=pointer]:
              - generic [ref=e169]: 
              - generic [ref=e170]: Branches
              - generic [ref=e171]: 
            - list:
              - listitem:
                - text: 
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e174]:
            - generic [ref=e175] [cursor=pointer]:
              - generic [ref=e176]: 
              - generic [ref=e177]: Camps and packages Management
              - generic [ref=e178]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e181]:
            - generic [ref=e182] [cursor=pointer]:
              - generic [ref=e183]: 
              - generic [ref=e184]: My Request
              - generic [ref=e185]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e188]:
            - generic [ref=e189] [cursor=pointer]:
              - generic [ref=e190]: 
              - generic [ref=e191]: My Request
              - generic [ref=e192]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e195]:
            - generic [ref=e196] [cursor=pointer]:
              - generic [ref=e197]: 
              - generic [ref=e198]: Wallet data for Nusuk Masar
              - generic [ref=e199]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e202]:
            - generic [ref=e203] [cursor=pointer]:
              - generic [ref=e204]: 
              - generic [ref=e205]: Medical Services Contracts
              - generic [ref=e206]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e209]:
            - generic [ref=e210] [cursor=pointer]:
              - generic [ref=e211]: 
              - generic [ref=e212]: Medical Services Contracts
              - generic [ref=e213]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e216]:
            - generic [ref=e217] [cursor=pointer]:
              - generic [ref=e218]: 
              - generic [ref=e219]: Passenger Transfer Statement
              - generic [ref=e220]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e223]:
            - generic [ref=e224] [cursor=pointer]:
              - generic [ref=e225]: 
              - generic [ref=e226]: A guest without a bag
              - generic [ref=e227]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e230]:
            - generic [ref=e231] [cursor=pointer]:
              - generic [ref=e232]: Vat invoicing declar
              - generic [ref=e233]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e236]:
            - generic [ref=e237] [cursor=pointer]:
              - generic [ref=e238]: 
              - generic [ref=e239]: A guest without a bag
              - generic [ref=e240]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e243]:
            - generic [ref=e244] [cursor=pointer]:
              - generic [ref=e245]: 
              - generic [ref=e246]: Vehicle entry permits for the mashaer
              - generic [ref=e247]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
          - text: 
          - listitem [ref=e250]:
            - generic [ref=e251] [cursor=pointer]:
              - generic [ref=e252]: 
              - generic [ref=e253]: Completion Certificate
              - generic [ref=e254]: 
            - list:
              - listitem:
                - list
          - text: 
          - listitem [ref=e257]:
            - generic [ref=e258] [cursor=pointer]:
              - generic [ref=e259]: 
              - generic [ref=e260]: Flights
              - generic [ref=e261]: 
            - list:
              - listitem:
                - list
              - listitem:
                - list
        - generic [ref=e263]:
          - button "" [ref=e265] [cursor=pointer]:
            - generic [ref=e266]: 
          - button [ref=e268] [cursor=pointer]:
            - img [ref=e269]
      - generic [ref=e272]:
        - generic [ref=e276]:
          - button "Add Ticket" [ref=e277] [cursor=pointer]:
            - img [ref=e279]
            - text: Add Ticket
          - generic [ref=e286]: 
          - button "ع" [ref=e287] [cursor=pointer]:
            - button "ع" [ref=e290]:
              - generic [ref=e291]: ع
              - img [ref=e292]
          - button [ref=e298] [cursor=pointer]:
            - img [ref=e299]
          - img [ref=e301] [cursor=pointer]
          - generic [ref=e306]:
            - button "Hello,Durward Jayden Alexandra Conroy Service Provider Company 21" [ref=e307] [cursor=pointer]:
              - img [ref=e308]
              - generic [ref=e309]:
                - generic [ref=e310]: Hello,Durward Jayden Alexandra Conroy
                - paragraph [ref=e311]: Service Provider Company 21
              - img [ref=e312]
            - text:  
        - generic [ref=e314]:
          - generic [ref=e317]:
            - link "Home" [ref=e318] [cursor=pointer]:
              - /url: /
            - link "Dashboard" [ref=e320] [cursor=pointer]:
              - /url: /protected/spc/dashboard
            - generic [ref=e321]: Dashboard
          - generic:
            - alert
          - generic [ref=e323]:
            - heading "Dashboard" [level=2] [ref=e324]
            - generic [ref=e325]:
              - generic [ref=e327]:
                - paragraph [ref=e328]: Total Contracts
                - paragraph [ref=e329]: "0"
              - generic [ref=e331]:
                - img [ref=e332]
                - paragraph [ref=e335]: Hajj Mission Contract Approval
                - paragraph [ref=e336]: "0"
              - generic [ref=e338]:
                - img [ref=e339]
                - paragraph [ref=e342]: Dependent Hajj Company Contract Approval
                - paragraph [ref=e343]: "0"
              - generic [ref=e345]:
                - img [ref=e346]
                - paragraph [ref=e349]: Independent Hajj Company Contract Approval
                - paragraph [ref=e350]: "0"
        - list [ref=e353]:
          - listitem [ref=e354]: ©2024 Ehajj
          - listitem [ref=e355]:
            - link "Terms and Conditions" [ref=e356] [cursor=pointer]:
              - /url: /terms-and-conditions
          - listitem [ref=e357]:
            - link "Privacy Policy" [ref=e358] [cursor=pointer]:
              - /url: /privacy-policy
          - listitem [ref=e359]: Ver:260614.1324
    - button [ref=e361] [cursor=pointer]:
      - img [ref=e362]
    - generic:  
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
  9  |     url : string = "https://masar-dev.haj.gov.sa/";
  10 |     email : Locator;
  11 |     idField : Locator;
  12 |     password : Locator;
  13 |     signInBtn : Locator;
  14 |     signInLink : Locator;
  15 |     card : Locator;
  16 |     otpInputs : Locator;
  17 |     idRadio : Locator;
  18 |     page : Page;
  19 | 
  20 | 
  21 | 
  22 |     constructor(page: Page) {
  23 |         this.page = page;
  24 |         this.email = page.getByPlaceholder('Enter Email');
  25 |         this.idField = page.locator('input[type="text"]');
  26 |         this.password = page.getByPlaceholder('Enter Password');
  27 |         this.signInBtn = page.locator('a[href="/pub/login"]');
  28 |         this.card = page.locator('h2:has-text("Sign in to your account")'); 
  29 |         this.signInLink = page.getByRole('button', { name: 'Sign In' });
  30 |         this.otpInputs = page.locator('input.otp-input');
  31 |         this.idRadio =   page.getByText('Login with Nafath');
  32 |     }
  33 | 
  34 |     async navigateToLoginPage() : Promise<void> {
  35 |         await this.page.goto(this.url);
  36 |         await this.page.waitForLoadState('networkidle');
  37 |         await this.page.screenshot({ path: 'screenshots/login_page.png' });
  38 |         await this.signInBtn.first().click({
  39 |             force: true
  40 |         });
  41 |     }
  42 | 
  43 |     async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
  44 |         await this.email.fill(email);
  45 |         await this.password.fill(password);
  46 |         await this.signInLink.click();
  47 | 
  48 |         const otpDigits = otpCode.split('');
  49 |         if (otpDigits.length !== 4) {
  50 |             throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
  51 |         }
  52 | 
  53 |         await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
  54 |         for (let index = 0; index < otpDigits.length; index++) {
  55 |             await this.otpInputs.nth(index).fill(otpDigits[index]);
  56 |             await this.page.waitForTimeout(200);
  57 |         }
  58 | 
  59 |         await this.otpInputs.nth(otpDigits.length - 1).focus();
  60 |         await this.page.waitForTimeout(500);
  61 |         await this.page.keyboard.press('Enter');
  62 |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  63 |         await this.page.waitForTimeout(3000);
  64 |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  65 |     }
  66 | 
  67 |     async loginWithID(idValue: string) : Promise<void> {
  68 |         // Click the ID radio button
  69 |         await this.idRadio.click();
  70 |         await this.page.waitForTimeout(500);
  71 | 
  72 |         await this.idField.waitFor({ state: 'visible', timeout: 1000 });
  73 | 
  74 |         await this.idField.fill(idValue);
  75 |         await this.signInLink.click();
  76 | 
  77 |         // No OTP flow: wait for page to load and dashboard URL
  78 |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  79 |         await this.page.waitForTimeout(3000);
> 80 |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
     |                         ^ Error: page.waitForURL: Test timeout of 180000ms exceeded.
  81 |     }
  82 |     async verifyLoginSuccess() : Promise<void> {
  83 |         await expect(this.page.url()).toContain('protected/moh/dashboard/requestsDashboard');
  84 |     }
  85 | }
```