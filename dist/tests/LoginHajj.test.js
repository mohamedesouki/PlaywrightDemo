"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
const LocalPO_1 = require("../PageObjects/LocalPO");
(0, test_1.test)('Login to the portal with Typescript @typescript', async ({ page }) => {
    const localPO = new LocalPO_1.LocalPO(page);
    await localPO.getLoginPage().navigateToLoginPage();
    await localPO.getLoginPage().loginToPortal("moh@elm.com", "moh123");
    await localPO.getLoginPage().verifyLoginSuccess();
});
