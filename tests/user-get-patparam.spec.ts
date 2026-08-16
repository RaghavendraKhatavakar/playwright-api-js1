import {test, expect} from '../fixtures/api.fixture';
import {UserApi} from '../api/user.api';

test('GET user by ID', async({userApi}) => {

    const userId = 1;

    const response = await userApi.getUser(userId);
    const responseBody = await response.json();

    //printing in console
    console.log("responseBody: ", responseBody);
    console.log("Status Code: ", response.status());
    console.log("Status Message: ", + response.statusText());

    //Assertion
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

});