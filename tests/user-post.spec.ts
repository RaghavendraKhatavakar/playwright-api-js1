import {test, expect} from '../fixtures/api.fixture';
import {User} from '../model/user-model';


test('test post data', async ({ userApi }) => {

    const requestBody: User = 
    {
        name: "Shruthi",
        username: "shruthijnn",
        email: "shruthi@gmail.com"
    }

    const response = await userApi.createUser(requestBody);

    const responseBody = await response.json();

    //printing in console
    console.log('post response: ', responseBody);
    console.log('post header: ', response.headers());
    console.log("POST API execution is Ended....")
    console.log('post name: ', responseBody.name)

    //Assertion
    expect(response.status()).toBe(201);
    expect(responseBody.name).toBe(requestBody.name);

});