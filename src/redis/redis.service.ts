import { Inject, Injectable } from "@nestjs/common";
import { RedisClient } from "./redis.provider";

@Injectable()
export class RedisService {
    public constructor(
        @Inject('REDIS_CLIENT')
        private readonly client: RedisClient,
    ) {}

    async set(key: string, value: string, expirationInSec: number) {
        await this.client.set(key, value, 'EX', expirationInSec);
    }

    async get(key: string) {
        return await this.client.get(key);
    }
    async delete(key: string) {
        return await this.client.del(key);
    }
}