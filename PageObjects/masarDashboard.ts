import {Page,type Locator,expect} from '@playwright/test';

export class masarDashboard {

    language:Locator;

    constructor(page: Page) {
        this.language = page.locator('div')
    .filter({ hasText: 'ع' });
    }

    async changeLanguage(): Promise<void> {
        await this.language.click();
    }

}