import {setWorldConstructor, World} from '@cucumber/cucumber';
import { APIRequestContext, APIResponse } from '@playwright/test';
import { UserApi } from '../api/user.api';

export class CustomWorld extends World {
    request!: APIRequestContext;
    response!: APIResponse;
    userApi!: UserApi;
    userID!: number;
}

setWorldConstructor(CustomWorld);