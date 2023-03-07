import { Scope } from './types'
import { responseConstant } from './../../constants/response.constant'
import { throwError, throwVerificationErrorMsg } from '../../../../private-modules/error/customErrorThrow.service'
import BcryptService from '../../../../private-modules/bcrypt/bcrypt'
import TokenService from '../../../../private-modules/tokens/tokens'
import { Artifact } from '../../../../private-modules/tokens/artifact'
import AuthRedis from '../../../../private-modules/redis/auth-redis'
import { REDIS_CONSTANTS } from '../../../../private-modules/redis/redis.constants'
import { TOKEN_CONSTANTS } from '../../../../private-modules/tokens/token.constants'

const db = require('../../db/models')

export default class Auth {
    private tokenService: TokenService
    private artifact: Artifact
    private AuthRedis: AuthRedis

    constructor() {
        this.tokenService = new TokenService()
        this.artifact = new Artifact()
        this.AuthRedis = new AuthRedis()
    }

    public async login(req: any) {
        const { username, password } = req.body
        const query = {
            where: { email: username },
            include: { model: db.PartnerAccount.scope(Scope.WITH_PASS), as: 'partnerAccounts' }
        }

        const partner: any = await db.Partner.getModel(query)

        if (!partner || !partner.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS
            throwError(MESSAGE, CODE)
        }

        const isMatched = await BcryptService.compareHash(password, partner?.partnerAccounts?.[0]?.password)

        if (!isMatched) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS
            throwError(MESSAGE, CODE)
        }

        const tokenId = await this.tokenService.tokenIdGenerator()

        const token = await this.tokenService.getJWTToken({
            email: username,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        })

        const authTokenPayload = {
            email: username,
            type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        }

        await this.AuthRedis.set(
            username,
            JSON.stringify(authTokenPayload),
            REDIS_CONSTANTS.REDIS.MODE.EX,
            REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        )

        const refreshToken = !!req?.body?.rememberme && (await this.artifact.generateArtifact(64))

        if (refreshToken) {
            await this.AuthRedis.setRedisMultiKey(
                refreshToken,
                `${partner.email}_refresh`,
                TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN,
                REDIS_CONSTANTS.REDIS.MODE.EX,
                String(REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION),
                tokenId,
                partner.id
            )
        }

        if (!token) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS
            throwError(MESSAGE, CODE)
        }

        const response = {
            token,
            token_exp: Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000, // Converts to milliseconds
            refresh_token: refreshToken || null,
            refresh_token_exp:
                (refreshToken && Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000 * 1000) || null // Converts to milliseconds,
        }

        return response
    }

    public async logout(req: any) {}

    public async register(req: any) {}

    public async token(partnerData: any) {
        const query = {
            where: { email: partnerData?.email },
            include: { model: db.PartnerAccount, as: 'partnerAccounts' }
        }

        const partner: any = await db.Partner.getModel(query)

        if (!partner || !partner.isEmailVerified) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS
            throwError(MESSAGE, CODE)
        }

        const refreshTokenKey = `${partner.email}_refresh`
        const refreshToken = JSON.parse(await this.AuthRedis.getToken(refreshTokenKey))

        if (
            refreshTokenKey !== `${partnerData?.email}_refresh` ||
            partnerData.subject !== TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN
        ) {
            const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN
            throwVerificationErrorMsg(MESSAGE, CODE)
        }

        const tokenId = await this.tokenService.tokenIdGenerator()

        const authTokenPayload = {
            email: partnerData.email,
            type: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: refreshToken.userId,
            tokenId
        }

        const token = await this.tokenService.getJWTToken({
            email: partnerData.email,
            subject: TOKEN_CONSTANTS.SUBJECT.LOGIN,
            userId: partner.id,
            tokenId
        })

        if (!token) {
            const { MESSAGE, CODE } = responseConstant.AUTH.LOGIN.INVALID_CREDENTIALS
            throwError(MESSAGE, CODE)
        }

        await this.AuthRedis.set(
            partnerData.email,
            JSON.stringify(authTokenPayload),
            REDIS_CONSTANTS.REDIS.MODE.EX,
            REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION
        )

        const response = {
            token,
            token_exp: Date.now() + REDIS_CONSTANTS.REDIS.MODE.REDIS_DURATION * 1000 // Converts to milliseconds
        }

        return response
    }

    public async verifyToken(req: any) {
        const token = req.headers.token
        const emailVerify = req.headers?.email_verify == 'true' || req.headers?.email_verify == true

        try {
            const isValidToken = await this.tokenService.verifyToken(token)
            if (isValidToken) {
                if (emailVerify) {
                    const decodeTokenData: any = await this.tokenService.decodeToken(token)
                    let temporaryPartner = await db.TemporaryPartner.getModel({
                        where: { email: decodeTokenData.email }
                    })
                    if (temporaryPartner) {
                        const updatedTemporaryPartner = await db.TemporaryPartner.updateModel(temporaryPartner, {
                            isEmailVerified: true
                        })
                        const { isEmailVerified } = updatedTemporaryPartner
                        return { isEmailVerified }
                    } else {
                        throwError('TemporaryPartner not found.', '404')
                    }
                }
                return {}
            } else {
                throwError(
                    responseConstant.AUTH.TOKEN.INVALID_TOKEN.MESSAGE,
                    responseConstant.AUTH.TOKEN.INVALID_TOKEN.CODE
                )
            }
        } catch (error) {
            return Promise.reject(error)
        }
    }

    public async setPassword(req: any) {}

    public async resendVerificationToken(req: any) {}

    public async forgetPassword(req: any) {}

    public async resetPassword(req: any) {}

    public async getMe(query: any) {
        const queryObject = {
            where: query,
            include: { model: db.PartnerAccount, as: 'partnerAccounts' }
        }

        const partner: any = await db.Partner.getModel(queryObject)
        return partner
    }

    public async updateMe(req: any) {}
}
