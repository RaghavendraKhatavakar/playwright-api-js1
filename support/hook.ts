import {Before, After} from '@cucumber/cucumber';
import {request as playwrightRequest} from '@playwright/test';
import { CustomWorld } from './world'
import 'dotenv/config';


Before(async function (this: CustomWorld) {

    this.request = await playwrightRequest.newContext({
        baseURL: process.env.API_BASE_URL
    });

});

After(async function (this: CustomWorld) {

    await this.request.dispose();
});