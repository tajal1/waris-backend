import { Scope } from './types';
import { responseConstant } from './../../constants/response.constant';
import { throwError } from '../../../../private_modules/error/customErrorThrow.service';
import BcryptService from '../../../../private_modules/bcrypt/bcrypt';
import TokenService from '../../../../private_modules/tokens/tokens';
import { Artifact } from '../../../../private_modules/tokens/artifact';
// import RedisService from '../../../../private_modules/redis/redis';
import { REDIS_CONSTANTS } from '../../../../private_modules/redis/redis.constants';
import { TOKEN_CONSTANTS } from '../../../../private_modules/tokens/token.constants';

const db = require('../../db/models');
const queryParser = require('../../queryParser/queryParser');

export default class Auth {
    private tokenService: TokenService;
    private artifact: Artifact;
    // private redisService: RedisService;

    constructor() {
        this.tokenService = new TokenService();
        this.artifact = new Artifact();
        // this.redisService = new RedisService();
    }

    public async login(req: any) {
        console.log('🚀 ~ file: auth.ts ~ line 26 ~ Auth ~ login ~ req', req);
        const { username, password } = req.body;
        const query = {
            where: { email: username },
            include: { model: db.PartnerAccount.scope(Scope.WITH_PASS), as: 'partnerAccounts' }
        };

        const partner: any = await db.Partner.getPartner(query);

        if (!partner || !partner.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const isMatched = await BcryptService.compareHash(password, partner?.partnerAccounts?.[0]?.password);

        if (!isMatched) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const tokenId = await this.tokenService.tokenIdGenerator();

        const token = await this.tokenService.getJWTToken({
            email: username,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        });

        const authTokenPayload = {
            email: username,
            type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        };

        // await this.redisService.set(
        //     username,
        //     JSON.stringify(authTokenPayload),
        //     REDIS_CONSTANTS.REDIS.MODE.EX,
        //     REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        // );

        const refreshToken = !!req?.body?.rememberme && (await this.artifact.generateArtifact(64));

        if (refreshToken) {
            // await this.redisService.setRedisMultiKey(
            //     refreshToken,
            //     `${partner.email}_refresh`,
            //     TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN,
            //     REDIS_CONSTANTS.REDIS.MODE.EX,
            //     String(REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION),
            //     tokenId,
            //     partner.id
            // );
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

    public async token(partnerData: any) {
        const query = {
            where: { email: partnerData?.email },
            include: { model: db.PartnerAccount, as: 'partnerAccounts' }
        };

        const partner: any = await db.Partner.getPartner(query);

        if (!partner || !partner.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        const refreshTokenKey = `${partner.email}_refresh`;
        // const refreshToken = JSON.parse(await this.redisService.getToken(refreshTokenKey));

        // if (
        //     refreshTokenKey !== `${partnerData?.email}_refresh` ||
        //     partnerData.subject !== TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN
        // ) {
        //     const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
        //     throwVerificationErrorMsg(MESSAGE, CODE);
        // }

        const tokenId = await this.tokenService.tokenIdGenerator();

        // const authTokenPayload = {
        //     email: partnerData.email,
        //     type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
        //     userId: refreshToken.userId,
        //     tokenId
        // };

        const token = await this.tokenService.getJWTToken({
            email: partnerData.email,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        });

        if (!token) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS;
            throwError(MESSAGE, CODE);
        }

        // await this.redisService.set(
        //     partnerData.email,
        //     JSON.stringify(authTokenPayload),
        //     REDIS_CONSTANTS.REDIS.MODE.EX,
        //     REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        // );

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
            include: { model: db.PartnerAccount, as: 'partnerAccounts' }
        };

        const partner: any = await db.Partner.getPartner(queryObject);
        return partner;
    }

    public async updateMe(req: any) {}
}
