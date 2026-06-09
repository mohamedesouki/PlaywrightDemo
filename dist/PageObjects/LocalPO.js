"use strict";
const LoginHajjPage_1 = require("./LoginHajjPage");
class LocalPO {
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginHajjPage_1.LoginHajjPage(page);
    }
    getLoginPage() {
        return this.loginPage;
    }
}
module.exports = LocalPO;
