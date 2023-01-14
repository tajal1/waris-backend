import { Scope } from './types';
import { responseConstant } from '../../constants/response.constant';
import { throwError, throwVerificationErrorMsg } from '../../../../private_modules/error/customErrorThrow.service';
import BcryptService from '../../../../private_modules/bcrypt/bcrypt';
import TokenService from '../../../../private_modules/tokens/tokens';
import { Artifact } from '../../../../private_modules/tokens/artifact';
import AuthRedis from '../../../../private_modules/redis/auth-redis';
import { REDIS_CONSTANTS } from '../../../../private_modules/redis/redis.constants';
import { TOKEN_CONSTANTS } from '../../../../private_modules/tokens/token.constants';

const db = require('../../db/models');
const userQueryParser = require('../../queryParser/queryParser');

export default class Auth {
    private tokenService: TokenService;
    private artifact: Artifact;
    private AuthRedis: AuthRedis;

    constructor() {
        this.tokenService = new TokenService();
        this.artifact = new Artifact();
        this.AuthRedis = new AuthRedis();
    }

    public async login(req: any) {
        const { username, password } = req.body;
        const query = {
            where: { email: username },
            include: { model: db.AgentAccount.scope(Scope.WITH_PASS), as: 'agentAccounts' }
        };

        const agent: any = await db.Agent.getModel(query);

        if (!agent || !agent.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const isMatched = await BcryptService.compareHash(password, agent?.agentAccounts?.[0]?.password);

        if (!isMatched) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const tokenId = await this.tokenService.tokenIdGenerator();

        const token = await this.tokenService.getJWTToken({
            email: username,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: agent.id,
            tokenId
        });

        const authTokenPayload = {
            email: username,
            type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: agent.id,
            tokenId
        };

        await this.AuthRedis.set(
            username,
            JSON.stringify(authTokenPayload),
            REDIS_CONSTANTS.REDIS.MODE.EX,
            REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        );

        const refreshToken = !!req?.body?.rememberme && (await this.artifact.generateArtifact(64));

        if (refreshToken) {
            await this.AuthRedis.setRedisMultiKey(
                refreshToken,
                `${agent.email}_refresh`,
                TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN,
                REDIS_CONSTANTS.REDIS.MODE.EX,
                String(REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION),
                tokenId,
                agent.id
            );
        }

        if (!token) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const response = {
            token,
            token_exp: Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000, // Converts to milliseconds
            refresh_token: refreshToken || null,
            refresh_token_exp:
                (refreshToken && Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000 * 1000) || null // Converts to milliseconds,
        };

        return response;
    }

    public async logout(req: any) {}

    public async register(req: any) {}

    public async token(agentData: any) {
        const query = {
            where: { email: agentData?.email },
            include: { model: db.AgentAccount, as: 'agentAccounts' }
        };

        const agent: any = await db.Agent.getModel(query);

        if (!agent || !agent.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const refreshTokenKey = `${agent.email}_refresh`;
        const refreshToken = JSON.parse(await this.AuthRedis.getToken(refreshTokenKey));

        if (
            refreshTokenKey !== `${agentData?.email}_refresh` ||
            agentData.subject !== TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN
        ) {
            const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
            throwVerificationErrorMsg(MESSAGE, CODE);
        }

        const tokenId = await this.tokenService.tokenIdGenerator();

        const authTokenPayload = {
            email: agentData.email,
            type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: refreshToken.userId,
            tokenId
        };

        const token = await this.tokenService.getJWTToken({
            email: agentData.email,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: agent.id,
            tokenId
        });

        if (!token) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        await this.AuthRedis.set(
            agentData.email,
            JSON.stringify(authTokenPayload),
            REDIS_CONSTANTS.REDIS.MODE.EX,
            REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        );

        const response = {
            token,
            token_exp: Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000 // Converts to milliseconds
        };

        return response;
    }

    public async verifyToken(req: any) {
        const token = req?.headers?.token;
        return !!token;
    }

    public async setPassword(req: any) {}

    public async resendVerificationToken(req: any) {}

    public async forgetPassword(req: any) {}

    public async resetPassword(req: any) {}

    public async getMe(query: any) {
        const queryObject = {
            where: query,
            include: { model: db.AgentAccount, as: 'agentAccounts' }
        };

        const agent: any = await db.Agent.getModel(queryObject);
        return agent;
    }

    public async updateMe(req: any) {}
}
