//import {test,expect} from '@playwright/test';
import {LocalPO} from '../PageObjects/LocalPO';
import {test} from '../PageObjects/fixtures';
import data from '../utils/LocalHajjLoging.json';
import idData from '../utils/LocalHajjIDLoging.json';

for (const user of data) {
test('Login to the portal with Typescript @local',async ({localPO}) =>{
  await localPO.getLoginPage().navigateToLoginPage();
  await localPO.getLoginPage().loginToPortal(user.username, user.password);
  await localPO.getLoginPage().verifyLoginSuccess();
  

});
}

/* test('Login to the portal with ID @local',async ({localPO}) =>{
  await localPO.getLoginPage().navigateToLoginPage();
  await localPO.getLoginPage().loginWithID('1234567890');
  await localPO.getLoginPage().verifyLoginSuccess();
}); */

/* for (const user of idData) {
test(`Login to the portal with ID Typescript @local - ${user.id}`,async ({localPO}) =>{
  await localPO.getLoginPage().navigateToLoginPage();
  await localPO.getLoginPage().loginWithID(user.id);
  await localPO.getLoginPage().verifyLoginSuccess();
  console.log(localPO);
console.log(localPO.constructor.name);
  await localPO.getDashboardPage().changeLanguage();
});
} */

     /*  const localPO = new LocalPO(page);
    await localPO.getLoginPage().navigateToLoginPage();
    await localPO.getLoginPage().loginToPortal("moh@elm.com", "moh123");
    await localPO.getLoginPage().verifyLoginSuccess(); */