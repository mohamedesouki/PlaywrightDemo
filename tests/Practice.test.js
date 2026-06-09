const {test} = require('@playwright/test');
const { describe } = require('node:test');

const URL = "https://rahulshettyacademy.com/loginpagePractise/";
const username = '#username';
const password = '#password';

test.describe.configure({ mode: 'parallel' });
test('Rahul practice @smoke',async ({page}) =>{

    await page.goto(URL);
    await page.locator(username).type('rahulshettyacademy');
    await page.locator(password).type('Learning@830$3mK2');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await page.locator('h4[class="card-title"]').first().waitFor();
    const titles = await page.locator('h4[class="card-title"]').allTextContents();
    console.log(titles);
    await page.pause();
})

test('Advanced UI',async ({page}) =>{
await page.goto(URL);
    await page.locator(username).type('rahulshettyacademy');
    await page.locator(password).type('Learning@830$3mK2');
    await page.locator('select[class="form-control"]').selectOption('consult');
  /*   const option = page.locator('option[value="consult"]');
    await option.waitFor();
    await option.click(); */
    await page.pause();

})

test('CheckBox',async ({page}) =>{
    await page.goto(URL);
    await page.locator('.radiotextsty').nth(1).click();
    await page.locator('#okayBtn').click();
    console.log(await page.locator('#terms').isChecked());
    if(!await page.locator('#terms').isChecked()){
        await page.locator('#terms').check();
    }
    
    await page.pause();
})

test('Handle another tab',async ({browser}) =>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(URL);
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator('[href*="documents-request"]').click(),
       

    ])


    

    })
    








