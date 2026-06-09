const {test, expect} = require('@playwright/test');

/*test('Navigate to the portal',async function({browser}){

    const context = browser.newContext();
    const page = (await context).newPage();
    (await page).goto("https://www.google.com")
})
*/
test('Navigat with anonymous function',async({page}) =>{
    await page.goto("https://sso.teachable.com/secure/9521/identity/login/otp");
    await page.locator('#email').fill("Shanab");
    await page.locator('#otp-login-btn').click();
    //await expect(page).toHaveTitle("Google");

})