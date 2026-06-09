//import {test,expect} from '@playwright/test';
import {LocalPO} from '../PageObjects/LocalPO';
import {test} from '../PageObjects/fixtures';
import data from '../utils/LocalHajjLoging.json';

for (const user of data) {
test('Login to the portal with Typescript @types',async ({localPO}) =>{
  await localPO.getLoginPage().navigateToLoginPage();
  await localPO.getLoginPage().loginToPortal(user.username, user.password);
  await localPO.getLoginPage().verifyLoginSuccess();
  

});
}
     /*  const localPO = new LocalPO(page);
    await localPO.getLoginPage().navigateToLoginPage();
    await localPO.getLoginPage().loginToPortal("moh@elm.com", "moh123");
    await localPO.getLoginPage().verifyLoginSuccess(); */