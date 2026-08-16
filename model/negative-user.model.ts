export interface NegativeTestData {

    scenario: string;
    payload: {
        name?: string
        username?: string
        email?: string
    }
    expectedStatus: number

}