import {LoginHajjPage} from './LoginHajjPage';
import {Page} from '@playwright/test';


export class LocalPO{
    loginPage : LoginHajjPage;
    page : Page;


    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginHajjPage(page);
        
    }

    getLoginPage() : LoginHajjPage {
        return this.loginPage;
    }

}