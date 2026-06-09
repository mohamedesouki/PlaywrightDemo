const {loginPage} = require('./loginPage');
const {dashpoardPage} = require('./dashboardPage');     
class POManager {

    constructor(page) {
        this.page = page;
        this.loginPage = new loginPage(this.page);
        this.dashboardPage = new dashpoardPage(this.page);
    }

    getLoginPage() {
        return this.loginPage;  
    }

    getDashboardPage() {
        return this.dashboardPage;
    }


    }   
module.exports = {POManager};