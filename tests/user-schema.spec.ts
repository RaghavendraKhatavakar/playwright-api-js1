import { test, expect } from '../fixtures/api.fixture';
import { validateSchema } from '../utils/schema-validator';
import userSchema from '../schemas/user.schema.json';

test('GET user - schema validation', async ({ userApi }) => {

    const response = await userApi.getUser(1);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log("responseBody--->  ", responseBody);
    console.log("userSchema--->  ", userSchema);

    validateSchema(responseBody, userSchema);

});