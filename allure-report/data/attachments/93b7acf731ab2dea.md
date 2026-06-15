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
Error: locator.fill: Test timeout of 180000ms exceeded.
Call log:
  - waiting for getByPlaceholder('Enter ID')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic "Accessibility Menu":
    - button "Accessibility Menu" [ref=e3] [cursor=pointer]
  - generic [ref=e6]:
    - generic [ref=e8]:
      - generic [ref=e10]:
        - generic [ref=e11]:
          - generic [ref=e12]:
            - img [ref=e13]
            - paragraph [ref=e19]: An Official website of the Kingdom of Saudi Arabia
          - button "How you know" [ref=e21] [cursor=pointer]:
            - generic [ref=e22]: How you know
            - img [ref=e24]
        - generic:
          - generic [ref=e26]:
            - generic [ref=e27]:
              - img [ref=e29]
              - generic [ref=e32]:
                - paragraph [ref=e33]: Official Saudi Government website URL ends with gov.sa
                - paragraph [ref=e34]: Website belongs to an official government organization in the Kingdom of Saudi Arabia always ends with gov.sa
            - generic [ref=e35]:
              - img [ref=e37]
              - generic [ref=e41]:
                - paragraph [ref=e42]: Official Secure websites use HTTPS for encryption and security
                - paragraph [ref=e43]: Secured governments websites in the Kingdom of Saudi Arabia use Https encryption
          - generic [ref=e44]:
            - img [ref=e45]
            - paragraph [ref=e53]: "Registered on Digital Government Authority:"
            - paragraph [ref=e54]: "20230103200"
      - generic [ref=e55]:
        - generic [ref=e56]:
          - navigation [ref=e57]:
            - generic [ref=e58]:
              - link [ref=e59] [cursor=pointer]:
                - /url: /
                - img [ref=e60]
              - list [ref=e61]:
                - listitem [ref=e62]:
                  - link "Home" [ref=e63] [cursor=pointer]:
                    - /url: /landing
                - listitem [ref=e64] [cursor=pointer]:
                  - generic [ref=e65]:
                    - text: Business
                    - img [ref=e66]
                - listitem [ref=e68]:
                  - link "Services" [ref=e69] [cursor=pointer]:
                    - /url: /landing/services
                - listitem [ref=e70]:
                  - link "Nusk Card Offers" [ref=e71] [cursor=pointer]:
                    - /url: /nusuk-card-partner-offers
                - listitem [ref=e72] [cursor=pointer]:
                  - generic [ref=e73]:
                    - text: Help and Support
                    - img [ref=e74]
              - generic [ref=e76]:
                - link " Search" [ref=e77] [cursor=pointer]:
                  - /url: /landing/search
                  - generic [ref=e78]: 
                  - text: Search
                - button "ع" [ref=e79] [cursor=pointer]:
                  - button "ع" [ref=e82]:
                    - img [ref=e83]
                    - generic [ref=e87]: ع
                - link "Sign In" [ref=e88] [cursor=pointer]:
                  - /url: /pub/login
                  - img [ref=e89]
                  - generic [ref=e92]: Sign In
            - text: 
          - generic [ref=e94]:
            - generic [ref=e95]:
              - generic:
                - group "1 / 3" [ref=e96]:
                  - generic [ref=e99]:
                    - heading "The Unified Platform for Hajj and Umrah Your partner in elevating the service of the pilgrims" [level=1] [ref=e100]:
                      - paragraph [ref=e101]: The Unified Platform for Hajj and Umrah
                      - paragraph [ref=e102]: Your partner in elevating the service of the pilgrims
                    - paragraph [ref=e103]: A unified platform under the management of the Ministry of Hajj and Umrah, enabling the system's partners to provide a smooth and flexible experience for pilgrims.
                    - generic [ref=e104] [cursor=pointer]:
                      - text: Discover Our Services
                      - img [ref=e105]
                - group "2 / 3" [ref=e107]:
                  - generic [ref=e110]:
                    - heading "The Unified Platform for Hajj and Umrah Your partner in elevating the service of the pilgrims" [level=1] [ref=e111]:
                      - paragraph [ref=e112]: The Unified Platform for Hajj and Umrah
                      - paragraph [ref=e113]: Your partner in elevating the service of the pilgrims
                    - paragraph [ref=e114]: A unified platform under the management of the Ministry of Hajj and Umrah, enabling the system's partners to provide a smooth and flexible experience for pilgrims.
                    - generic [ref=e115] [cursor=pointer]:
                      - text: Discover Our Services
                      - img [ref=e116]
                - group "3 / 3" [ref=e118]:
                  - generic [ref=e121]:
                    - heading "The Unified Platform for Hajj and Umrah Your partner in elevating the service of the pilgrims" [level=1] [ref=e122]:
                      - paragraph [ref=e123]: The Unified Platform for Hajj and Umrah
                      - paragraph [ref=e124]: Your partner in elevating the service of the pilgrims
                    - paragraph [ref=e125]: A unified platform under the management of the Ministry of Hajj and Umrah, enabling the system's partners to provide a smooth and flexible experience for pilgrims.
                    - generic [ref=e126] [cursor=pointer]:
                      - text: Discover Our Services
                      - img [ref=e127]
            - button "Previous slide" [disabled]
            - button "Next slide" [ref=e129] [cursor=pointer]
            - generic [ref=e130]:
              - button "Go to slide 1" [ref=e131] [cursor=pointer]
              - button "Go to slide 2" [ref=e132] [cursor=pointer]
              - button "Go to slide 3" [ref=e133] [cursor=pointer]
        - generic [ref=e135]:
          - img [ref=e138] [cursor=pointer]
          - generic [ref=e140]:
            - paragraph [ref=e141]: Nusuk Masar
            - paragraph [ref=e142]: A unified experience through a single portal that enables ecosystem partners to provide their services to the Guests of Allah.
            - paragraph [ref=e143]: Everything you need to know about managing your Hajj journey.
      - generic [ref=e146]:
        - paragraph [ref=e147]: Time limits for Hajj and Umrah
        - generic [ref=e148]:
          - generic [ref=e150]:
            - generic [ref=e151] [cursor=pointer]: Umrah
            - generic [ref=e152] [cursor=pointer]: Hajj
          - tablist [ref=e154]:
            - tab "Register as a Service Provider" [selected] [ref=e155] [cursor=pointer]
            - tab "Registration of Service Providers" [ref=e156] [cursor=pointer]
            - tab "Activate Hajj Missions" [ref=e157] [cursor=pointer]
          - tabpanel "Register as a Service Provider" [ref=e160]:
            - generic [ref=e163]:
              - paragraph [ref=e164]: Register as a Service Provider
              - paragraph [ref=e165]: Become one of the licensed companies to provide essential services to pilgrims in the Holy Sites.
              - link "Register Now" [ref=e166] [cursor=pointer]:
                - /url: /pub/register-account
                - text: Register Now
                - img [ref=e167]
      - generic [ref=e171]:
        - generic [ref=e172]:
          - heading "Your Way to Serve Pilgrims" [level=1] [ref=e173]
          - paragraph [ref=e174]: We are committed to providing a wide range of services to facilitate the journey of pilgrims. We also care about the needs of our success partners in the system by placing them at the center of everything we do.
        - generic [ref=e175]:
          - generic [ref=e177]:
            - heading "Offer Your Services to Pilgrims" [level=2] [ref=e178]
            - generic [ref=e179]:
              - button "Previous slide" [disabled]:
                - img
              - button "Next slide" [ref=e180] [cursor=pointer]:
                - img [ref=e181]
          - generic [ref=e186]:
            - generic:
              - group "1 / 10" [ref=e187]:
                - generic [ref=e188]:
                  - img [ref=e189]
                  - heading "External Agents Count" [level=3] [ref=e190]
                  - paragraph [ref=e191]: These are companies based outside the Kingdom that have contracts with Saudi Umrah companies to offer Umrah services in the pilgrim's home country.
              - group "2 / 10" [ref=e192]:
                - generic [ref=e193]:
                  - img [ref=e194]
                  - heading "Umrah Companies" [level=3] [ref=e195]
                  - paragraph [ref=e196]: These are companies licensed by the Ministry of Hajj and Umrah to provide services to pilgrims arriving from outside the Kingdom.
              - group "3 / 10" [ref=e197]:
                - generic [ref=e198]:
                  - img [ref=e199]
                  - heading "Service Provider Companies" [level=3] [ref=e200]
                  - paragraph [ref=e201]: The companies responsible to offer all needed field services to operators and pilgrims to ensure a comfortable stay for them.
              - group "4 / 10" [ref=e202]:
                - generic [ref=e203]:
                  - img [ref=e204]
                  - heading "Housing Services Providers" [level=3] [ref=e205]
                  - paragraph [ref=e206]: Licensed companies to provide housing services for pilgrims
              - group "5 / 10" [ref=e207]:
                - generic [ref=e208]:
                  - img [ref=e209]
                  - heading "Food Service Providers" [level=3] [ref=e210]
                  - paragraph [ref=e211]: Licensed companies and contractors providing food services to pilgrims
              - group "6 / 10" [ref=e212]:
                - generic [ref=e213]:
                  - img [ref=e214]
                  - heading "Lifting Service Providers" [level=3] [ref=e215]
                  - paragraph [ref=e216]: Licensed companies for luggage transportation of pilgrims in Madinah
              - group "7 / 10" [ref=e217]:
                - generic [ref=e218]:
                  - img [ref=e219]
                  - heading "Luggage Transport Service Providers" [level=3] [ref=e220]
                  - paragraph [ref=e221]: Companies responsible for transporting luggage of pilgrims, whether between cities or from ports to cities or from cities to ports.
              - group "8 / 10" [ref=e222]:
                - generic [ref=e223]:
                  - img [ref=e224]
                  - heading "Independent Hajj Companies" [level=3] [ref=e225]
                  - paragraph [ref=e226]: These are the companies that serve pilgrims arriving from countries where there is no Hajj Affairs Office.
              - group "9 / 10" [ref=e227]:
                - generic [ref=e228]:
                  - img [ref=e229]
                  - heading "Dependent Hajj Companies" [level=3] [ref=e230]
                  - paragraph [ref=e231]: These are the companies operating under the umbrella of the Hajj Affairs Offices.
              - group "10 / 10" [ref=e232]:
                - generic [ref=e233]:
                  - img [ref=e234]
                  - heading "Hajj Missions" [level=3] [ref=e235]
                  - paragraph [ref=e236]: It is the authorized entity in each Islamic country responsible for organizing and managing pilgrims arriving from Islamic countries.
      - generic [ref=e239]:
        - heading "Nusuk Masar in Numbers" [level=3] [ref=e240]
        - generic [ref=e241]:
          - generic [ref=e242]:
            - generic [ref=e243]:
              - text: "81"
              - generic [ref=e244]: +
            - paragraph [ref=e246]: Hajj Missions
          - generic [ref=e247]:
            - generic [ref=e248]:
              - text: "35"
              - generic [ref=e249]: +
            - paragraph [ref=e251]: Service Providers Companies
          - generic [ref=e252]:
            - generic [ref=e253]:
              - text: 5,000
              - generic [ref=e254]: +
            - paragraph [ref=e256]: Service Providers
          - generic [ref=e257]:
            - generic [ref=e258]:
              - text: 10.5M
              - generic [ref=e259]: +
            - paragraph [ref=e261]: Umrah Visas Count
          - generic [ref=e262]:
            - generic [ref=e263]: "257"
            - paragraph [ref=e265]: Umrah Companies
          - generic [ref=e266]:
            - generic [ref=e267]: 3,792
            - paragraph [ref=e269]: External Agents Count
          - generic [ref=e270]:
            - generic [ref=e271]: "172"
            - paragraph [ref=e273]: Country Count
          - generic [ref=e274]:
            - generic [ref=e275]: "116"
            - paragraph [ref=e277]: Number of nationalities
      - generic [ref=e280]:
        - generic [ref=e281]:
          - paragraph [ref=e282]: FAQ
          - generic [ref=e283]:
            - textbox "Search" [ref=e284]
            - generic [ref=e285]: 
        - generic: 
        - tablist [ref=e287]:
          - tab "Haj" [selected] [ref=e288] [cursor=pointer]
          - tab "Umrah" [ref=e289] [cursor=pointer]
        - generic [ref=e291]:
          - tabpanel "Registration of Service Providers" [ref=e292]:
            - generic [ref=e295]:
              - heading "What's Hajj Mawaqeet ? " [level=2] [ref=e297]:
                - button "What's Hajj Mawaqeet ? " [ref=e298] [cursor=pointer]:
                  - generic [ref=e299]: What's Hajj Mawaqeet ?
                  - text: 
              - heading "What are the pillars of Islam? " [level=2] [ref=e301]:
                - button "What are the pillars of Islam? " [ref=e302] [cursor=pointer]:
                  - generic [ref=e303]: What are the pillars of Islam?
                  - text: 
          - text:                                   
      - generic [ref=e307]:
        - generic [ref=e308]:
          - generic [ref=e309]:
            - img [ref=e310]
            - generic [ref=e313]:
              - paragraph [ref=e314]: Download Nusuk App
              - paragraph [ref=e315]: Your Virtual Assistant in your Journey
          - paragraph [ref=e316]: "Manage your reservations, stay informed and navigate effortlessly - all in one app. The app is available in:"
          - generic [ref=e317]:
            - img [ref=e318] [cursor=pointer]
            - img [ref=e319] [cursor=pointer]
            - img [ref=e320] [cursor=pointer]
        - img [ref=e321]
      - generic [ref=e324]:
        - generic [ref=e325]:
          - generic [ref=e326]:
            - generic [ref=e327]: Important Links
            - generic [ref=e328]:
              - generic [ref=e330] [cursor=pointer]:
                - text: Ministry of Hajj and Umrah
                - img [ref=e331]
              - generic [ref=e335] [cursor=pointer]:
                - text: Nusuk
                - img [ref=e336]
              - generic [ref=e340] [cursor=pointer]:
                - text: Ministry of Foreign Affairs - Visa Platform
                - img [ref=e341]
              - generic [ref=e345] [cursor=pointer]:
                - text: Saudi Business Center
                - img [ref=e346]
              - generic [ref=e350] [cursor=pointer]:
                - text: Guests of God Service Program
                - img [ref=e351]
              - generic [ref=e355] [cursor=pointer]:
                - text: General Authority for the Care of the Two Holy Mosques
                - img [ref=e356]
          - generic [ref=e359]:
            - generic [ref=e360]: Help and Support
            - generic [ref=e361]:
              - link "User guides" [ref=e363] [cursor=pointer]:
                - /url: /landing/Guide
              - link "FAQ" [ref=e365] [cursor=pointer]:
                - /url: /landing/FAQ
              - 'link "Hajj: eHaj@haj.gov.sa" [ref=e367] [cursor=pointer]':
                - /url: mailTo:eHaj@haj.gov.sa
              - 'link "Umrah: eUmrah@haj.gov.sa" [ref=e369] [cursor=pointer]':
                - /url: mailTo:eUmrah@haj.gov.sa
              - link "00966920026265" [ref=e371] [cursor=pointer]:
                - /url: tel:00966920026265
          - generic [ref=e372]:
            - generic [ref=e373]: Social Media
            - generic [ref=e374]:
              - img [ref=e376] [cursor=pointer]
              - img [ref=e381] [cursor=pointer]
              - img [ref=e385] [cursor=pointer]
        - generic [ref=e388]:
          - generic [ref=e389]:
            - link "All rights reserved to the Nusk Masar platform © 2026" [ref=e390] [cursor=pointer]:
              - /url: https://www.haj.gov.sa/Home
            - generic [ref=e391]:
              - link "Terms and Conditions" [ref=e392] [cursor=pointer]:
                - /url: /terms-and-conditions
              - link "Privacy Policy" [ref=e393] [cursor=pointer]:
                - /url: /privacy-policy
              - link "Site map" [ref=e394] [cursor=pointer]:
                - /url: /landing/site-map
          - generic [ref=e395]:
            - link [ref=e396] [cursor=pointer]:
              - /url: /
              - img [ref=e397]
            - img [ref=e418] [cursor=pointer]
            - img [ref=e421]
    - button [ref=e473] [cursor=pointer]:
      - img [ref=e474]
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
  17  |     page : Page;
  18  | 
  19  | 
  20  | 
  21  |     constructor(page: Page) {
  22  |         this.page = page;
  23  |         this.email = page.getByPlaceholder('Enter Email');
  24  |         this.id = page.getByPlaceholder('Enter ID');
  25  |         this.password = page.getByPlaceholder('Enter Password');
  26  |         this.signInBtn = page.locator('a[href="/pub/login"]');
  27  |         this.card = page.locator('h2:has-text("Sign in to your account")'); 
  28  |         this.signInLink = page.getByRole('button', { name: 'Sign In' });
  29  |         this.otpInputs = page.locator('input.otp-input');
  30  |     }
  31  | 
  32  |     async navigateToLoginPage() : Promise<void> {
  33  |         await this.page.goto(this.url);
  34  |         await this.page.waitForLoadState('networkidle');
  35  |         await this.page.screenshot({ path: 'screenshots/login_page.png' });
  36  |         await this.signInBtn.first().click({
  37  |             force: true
  38  |         });
  39  |     }
  40  | 
  41  |     async loginToPortal(email: string, password: string, otpCode: string = "1111") : Promise<void> {
  42  |         await this.email.fill(email);
  43  |         await this.password.fill(password);
  44  |         await this.signInLink.click();
  45  | 
  46  |         const otpDigits = otpCode.split('');
  47  |         if (otpDigits.length !== 4) {
  48  |             throw new Error(`OTP code must contain 4 digits. Received: ${otpCode}`);
  49  |         }
  50  | 
  51  |         await this.page.waitForSelector('input.otp-input', { state: 'visible', timeout: 60000 });
  52  |         for (let index = 0; index < otpDigits.length; index++) {
  53  |             await this.otpInputs.nth(index).fill(otpDigits[index]);
  54  |             await this.page.waitForTimeout(200);
  55  |         }
  56  | 
  57  |         await this.otpInputs.nth(otpDigits.length - 1).focus();
  58  |         await this.page.waitForTimeout(500);
  59  |         await this.page.keyboard.press('Enter');
  60  |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  61  |         await this.page.waitForTimeout(3000);
  62  |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  63  |     }
  64  | 
  65  |     async loginWithID(idValue: string) : Promise<void> {
  66  |         // try a few common ID input selectors if placeholder differs
  67  |         let idLocator: Locator | null = this.id;
  68  |         const candidates: Locator[] = [
  69  |             this.page.getByPlaceholder('Enter ID'),
  70  |             this.page.getByPlaceholder('Enter National ID'),
  71  |             this.page.locator('input[name="id"]'),
  72  |             this.page.locator('input[id*="id"]')
  73  |         ];
  74  | 
  75  |         for (const cand of candidates) {
  76  |             try {
  77  |                 if (await cand.count() > 0) {
  78  |                     idLocator = cand;
  79  |                     break;
  80  |                 }
  81  |             } catch (e) {
  82  |                 // ignore and try next
  83  |             }
  84  |         }
  85  | 
  86  |         if (!idLocator) {
  87  |             throw new Error('ID input not found on login page');
  88  |         }
  89  | 
> 90  |         await idLocator.fill(idValue);
      |                         ^ Error: locator.fill: Test timeout of 180000ms exceeded.
  91  |         await this.signInLink.click();
  92  | 
  93  |         // No OTP flow: wait for page to load and dashboard URL
  94  |         await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  95  |         await this.page.waitForTimeout(3000);
  96  |         await this.page.waitForURL(/protected\/moh\/dashboard\/requestsDashboard/, { timeout: 180000 });
  97  |     }
  98  |     async verifyLoginSuccess() : Promise<void> {
  99  |         await expect(this.page.url()).toContain('protected/moh/dashboard/requestsDashboard');
  100 |     }
  101 | }
```