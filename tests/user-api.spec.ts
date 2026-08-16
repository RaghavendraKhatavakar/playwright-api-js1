/*import {test, expect} from '@playwright/test';

const userId = 1;

test('GET user by query params', async({request}) => {
    const response = await request.get('/posts', {
        params: {
            userId: userId
    }
    });
    const responseBody = await response.json();
    console.log("responseBody: ", responseBody);
    console.log("Status Code: ", response.status());
    console.log("Status Message: ", response.statusText());
    

    //Assertion
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe("OK");

}); */