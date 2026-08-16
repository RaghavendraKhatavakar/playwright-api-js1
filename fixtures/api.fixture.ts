import {test as base, request} from '@playwright/test';
import {UserApi} from '../api/user.api'

type ApiFixtures = {
    userApi: UserApi; 

};

export const test = base.extend<ApiFixtures>({
    userApi: async ({
        request}, use) => {
            const userApi = new UserApi(request);
            await use(userApi)

        }
    })

export {expect} from '@playwright/test';
