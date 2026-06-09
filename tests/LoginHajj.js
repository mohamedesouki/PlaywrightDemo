import { test } from '@playwright/test';
import { LocalPO } from '../PageObjects/LocalPO';
test('Login to the portal', async ({ page }) => {
    const localPO = new LocalPO(page);
    await localPO.getLoginPage().navigateToLoginPage();
    await localPO.getLoginPage().loginToPortal("test@example.com", "moh@123");
});
