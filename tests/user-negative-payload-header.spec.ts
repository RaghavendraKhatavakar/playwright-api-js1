import { test, expect } from '../fixtures/api.fixture';
import negativeUsers from '../test-data/negative-users.json';
import { NegativeTestData } from '../model/negative-user.model';
import NegativeHeaders from '../test-data/negative-headers.json'
import { NegativerHeaderTestData } from '../model/negative-header.model';

test('validate negative testcase for invalid header', async ({userApi}) => {

    const testHeader = NegativeHeaders[0] as NegativerHeaderTestData; 
    const testData = negativeUsers[0] as NegativeTestData;
    
    console.log(testData.scenario);
    console.log(testData.payload);
    console.log(testData.expectedStatus);
    
    const response = await userApi.createUser(testData.payload ?? {}, testHeader.headers);
    console.log("header passed->  ", testHeader.headers)
    const jsonResponse =  await response.json();
    console.log("response----> ", jsonResponse);
    console.log(response.status());

});


