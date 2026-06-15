import {test as base} from '@playwright/test';
import {LocalPO} from '../PageObjects/LocalPO';
import data from '../utils/LocalHajjLoging.json';

type MyFixtures = {
    localPO : LocalPO;
}


export const test = base.extend<MyFixtures>({
    localPO : async ({page}, use) => {
        const localPO = new LocalPO(page);
        await use(localPO);
        
    }

  
})




