import { test, expect } from '../fixtures/api.fixture';
import negativeUsers from '../test-data/negative-users.json';
import { NegativeTestData } from '../model/negative-user.model';

for (const negativeUser of negativeUsers) {
    test(`validate negative testcase for ${negativeUser.scenario}`, async ({userApi}) => {

    const testData: NegativeTestData = negativeUser;
    
    console.log(testData.scenario);
    console.log(testData.payload);
    console.log(testData.expectedStatus);
    
    const response = await userApi.createUser(testData.payload ?? {});
    const jsonResponse =  await response.json();
    console.log("response ", jsonResponse);
    console.log(response.status());

});

}


