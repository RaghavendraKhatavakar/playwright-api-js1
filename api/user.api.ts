import { APIRequestContext } from "@playwright/test";

export class UserApi {
    constructor(private request: APIRequestContext) {

    }

    async getUser(userId: number) {
        return await this.request.get(`/users/${userId}`)

    }

    async createUser(
                    userPayload: Object,
                    headers?: Record<string, string>) {
        return await this.request.post('/users', {
            headers,
            data: userPayload
        })

    }
}