import { REDIS_CONSTANTS } from './redis.constants';
import redis from './redis-module';
import { IRedisObject } from './redis-object.interface';

class AuthRedis {
    client: any;

    constructor() {
        this.client = redis;
    }

    async set(
        key: any,
        value: string,
        ex: string = REDIS_CONSTANTS.REDIS.MODE.EX,
        duration: number = REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
    ) {
        return await this.client.set(key, value, ex, duration);
    }

    async getToken(key: string): Promise<string | boolean | any> {
        if (key !== null && key !== undefined && key !== 'undefined') {
            return await this.client.get(key);
        }
    }

    async delete(key: string | string[]) {
        if (key !== null && key !== undefined && key !== 'undefined') {
            return await this.client.del(key);
        }
    }

    async setMultiple(
        objects: IRedisObject,
        mode: string = REDIS_CONSTANTS.REDIS.MODE.EX,
        expiryDuration: number = REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
    ): Promise<object> {
        const dataKeys = Object.keys(objects);
        const result = dataKeys.map(async (key) => {
            const action = await this.set(key, objects[key], mode, expiryDuration);
            return action;
        });

        return result;
    }

    async deleteMultiple(keys: string[]): Promise<object> {
        const result = keys.map(async (key) => {
            if (key !== null && key !== undefined && key !== 'undefined') {
                return await this.delete(key);
            }
        });
        return result;
    }

    setRedisMultiKey = async (
        token: string,
        email: string,
        subject: string,
        role: string,
        mode: string,
        duration: number,
        tokenId?: number,
        userId?: number
    ): Promise<void> => {
        const emailInPayload = email.replace('_refresh', ''); // Remove _refresh postfix from email

        const tokenPayload = {
            email: emailInPayload,
            subject,
            role,
            tokenId,
            userId
        };

        const emailPayload = {
            token,
            subject,
            role,
            tokenId,
            userId
        };
        const obj = {
            [email]: JSON.stringify(emailPayload),
            [token]: JSON.stringify(tokenPayload)
        };
        const emailInfo = await this.getToken(email);

        if (!emailInfo) {
            this.setMultiple(obj, mode, duration);
        } else {
            const oldToken = JSON.parse(emailInfo).token;

            await this.delete(oldToken);

            this.setMultiple(obj, mode, duration);
        }
    };

    async deleteRedisEmailTokenKey(email: string, token: string) {
        const refreshEmail = email + '_refresh';
        const emailInfo = await this.getToken(refreshEmail);

        if (emailInfo) {
            const oldKey = JSON.parse(emailInfo).token;
            return await this.deleteMultiple([refreshEmail, oldKey]);
        } else {
            const tokenInfo = await this.getToken(token);

            if (tokenInfo) {
                const oldEmail = JSON.parse(tokenInfo).email;
                return await this.deleteMultiple([token, oldEmail]);
            }
        }
    }
}

export default AuthRedis;
