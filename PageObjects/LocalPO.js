"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalPO = void 0;
const LoginHajjPage_1 = require("./LoginHajjPage");
const test_1 = require("@playwright/test");
class LocalPO {
    loginPage;
    page;
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginHajjPage_1.LoginHajjPage(page);
    }
    getLoginPage() {
        return this.loginPage;
    }
}
exports.LocalPO = LocalPO;
//# sourceMappingURL=LocalPO.js.map