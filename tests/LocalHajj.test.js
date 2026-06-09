const {test, expect} = require('@playwright/test');

const loginBtn = 'a.login-button';


 test('Login to the portal',async ({page}) =>{
await page.goto("https://masar-qa.haj.gov.sa/landing");
await page.waitForSelector(loginBtn);
//await page.locator(loginBtn).click();
//await page.locator(loginBtn).first().click();
await page.getByRole('link', { name: 'Sign in' }).click();
await page.getByPlaceholder('Enter Email').fill('moh@elm.com');
await page.getByPlaceholder('Enter Password').fill('moh123');
await page.getByRole('button', { name: 'Sign In' }).click();
await page.waitForSelector('input[autocomplete="one-time-code"]');

let count = await page.locator('input[autocomplete="one-time-code"]').count();
for(let i=0; i<count; i++){
    await page.locator('input[autocomplete="one-time-code"]').nth(i).pressSequentially('1');
}
//await page.locator('input[autocomplete="one-time-code"]').first().pressSequentially('1');

await page.pause();
}) 

