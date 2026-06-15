import {LoginHajjPage} from './LoginHajjPage';
import {masarDashboard} from './masarDashboard';
import {Page} from '@playwright/test';


export class LocalPO{
    loginPage : LoginHajjPage;
    masarDashboard : masarDashboard;

    page : Page;


    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginHajjPage(page);
        this.masarDashboard = new masarDashboard(page);
    }

    getLoginPage() : LoginHajjPage {
        return this.loginPage;
    }
    

    getDashboardPage() : masarDashboard {
        return this.masarDashboard;
    }

}