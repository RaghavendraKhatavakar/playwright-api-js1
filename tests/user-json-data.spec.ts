import { test, expect } from '../fixtures/api.fixture';
import { User } from '../model/user-model';
import users from '../test-data/users.json';

for(const user of users) {
    console.log(user);
    
    test(`POST user - ${user.username}`, async ({ userApi }) => {
        
        console.log(`${user.username}`);

        const requestBody: User = user;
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

}