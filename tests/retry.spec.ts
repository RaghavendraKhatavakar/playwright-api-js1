import {test, expect} from '@playwright/test';

test('validate retry test mechanism', () => {

    let attempt = 0;
    let maxAttempts = 3;
    let success = false;

    while(attempt <maxAttempts && !success) {
        attempt++;
        console.log(`Attempts: ${attempt}`);
        
        try {
            if(attempt < 3) {
                throw new Error('Temp failure')
            }
            success = true;
        } catch (error)  {
            console.log(`Attempt: ${attempt} failed`);
            if(attempt === maxAttempts) {
                throw error;
            }
        }
    }
    expect(success).toBe(true);
})

