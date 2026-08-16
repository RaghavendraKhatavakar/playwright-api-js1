import {Given, When, Then} from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { UserApi } from '../api/user.api';

type UserWorld = CustomWorld & {
    userApi: UserApi;
};

Given('I have a valid user ID', async function (this: UserWorld) {
    this.userID = 1;
    console.log('user ID: ', this.userID);
});

When('I send a GET request for the user', async function (this: UserWorld) {
    this.response = await this.userApi.getUser(this.userID);
    console.log('Response status:', this.response.status());
});

Then('the response status should be 200', async function (this: UserWorld) {
    if (!this.response) {
        throw new Error('Response was not created');
    }

    if (this.response.status() !== 200) {
        throw new Error(`Expected status 200 but received ${this.response.status()}`);
    }
});
    



