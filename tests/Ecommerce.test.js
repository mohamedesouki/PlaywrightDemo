const {test, expect} = require('@playwright/test');
//const {loginPage} = require('../PageObjects/loginPage');
//const {dashpoardPage} = require('../PageObjects/dashboardPage');
const {POManager} = require('../PageObjects/POManager');
const data = JSON.parse(JSON.stringify(require('../utils/orderTestData.json')));

  

test.describe('Order Flow', () => {
    test.describe.configure({ mode: 'parallel' });


for (const product of data) {
test(`select item ${product.productName}`,async({page})=>{

    const poManager = new POManager(page);
    const loginpage = poManager.getLoginPage();
    const dashboardpage = poManager.getDashboardPage();

    loginpage.navigateToLoginPage();
    loginpage.validLogin(product.username, product.password);

    await page.waitForLoadState('networkidle');
   
    expect( dashboardpage.selectProduct(product.productName)).toBeTruthy();
    await page.locator('text = Checkout').click();
    await page.locator('input[placeholder="Select Country"]').pressSequentially('eg',{delay:500});
    await page.locator('.ta-results').waitFor();
    const count2 = await page.locator('.ta-results button').count();
    await page.locator('.ta-results button').nth(1).click();
    await page.locator('a[class="btnn action__submit ng-star-inserted"]').click();
    await page.pause();
    
})}})