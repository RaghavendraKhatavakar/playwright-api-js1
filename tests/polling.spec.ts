import {test, expect} from '@playwright/test';
import {poll} from '../utils/polling';

test('Polling validation', async () => {

    let counter = 0;

    await poll(async () => {
        counter ++;
        console.log(`Attempt: ${counter}`);
        return counter === 3;
    },
    5, 1000);

    expect(counter).toBe(3);

    })

