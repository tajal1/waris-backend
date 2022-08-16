import Jwt from './jwt';
import { Artifact } from './artifact';
import { TOKEN_CONSTANTS } from './token.constants';

export class TokensService {
    jwtSecret: string;
    private jwt: any;
    private artifact: any;
    constructor() {
        this.jwt = new Jwt();
        this.artifact = new Artifact();

        try {
            this.jwtSecret = process.env.JWT_SECRET || TOKEN_CONSTANTS.JWT_SALT;
        } catch (e) {
            throw new Error(TOKEN_CONSTANTS.JWT_SALT_REQUIRED);
        }
    }

    async getServiceToken(email: string): Promise<string | object> {
        const payload = {
            email,
            createdAt: Date.now()
        };

        const expireTime = TOKEN_CONSTANTS.REGISTER_REQUEST_TOKEN.REGISTER_REQUEST_TOKEN_EXPIRE;

        try {
            return this.jwt.sign(payload, this.jwtSecret, {
                expiresIn: expireTime
            });
        } catch (e: any) {
            throw new Error(e);
        }
    }

    async getJWTToken(payData: object): Promise<string | object> {
        const payload = {
            ...payData,
            createdAt: Date.now()
        };

        const expireTime = TOKEN_CONSTANTS.AUTH_JWT.JWT_TOKEN_EXPIRE;

        try {
            const token = this.jwt.sign(payload, this.jwtSecret, {
                expiresIn: expireTime
            });
            return token;
        } catch (e: any) {
            throw new Error(e);
        }
    }

    async decodeToken(token: string | string[]): Promise<{ [key: string]: any } | string> {
        try {
            return this.jwt.decode(token);
        } catch (e) {
            throw new Error(TOKEN_CONSTANTS.TOKEN_MESSAGES.UNABLE_TO_DECODE_JWT);
        }
    }

    async verifyToken(token: string): Promise<boolean> {
        try {
            await this.jwt.verify(token, this.jwtSecret);
            return true;
        } catch (e) {
            return false;
        }
    }

    async getArtifactToken(): Promise<string> {
        const artifactTokenLength = TOKEN_CONSTANTS.ARTIFACT_TOKEN_LENGTH;

        if (!artifactTokenLength) {
            throw new Error();
        } else {
            return await this.artifact.generateArtifact(artifactTokenLength);
        }
    }

    async tokenIdGenerator(): Promise<number> {
        return await Math.floor(100000 + Math.random() * 900000);
    }
}

export default TokensService;
