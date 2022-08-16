import express from 'express';
import { NextFunction } from 'express';
import { auth } from '../../../routes/urls';
import { throwVerificationErrorMsg } from '../../../../../private_modules/error/customErrorThrow.service';
import { ErrorHttpResponse } from '../../../../../private_modules/error/errorHttpResponse.service';
// import RedisService from '../../../../../private_modules/redis/redis';
import { responseConstant } from '../../../constants/response.constant';
import { TOKEN_CONSTANTS } from '../../../../../private_modules/tokens/token.constants';
import TokenService from '../../../../../private_modules/tokens/tokens';

export class AuthMiddleware {
    async use(req: express.Request, res: express.Response, next: NextFunction) {
        let token = `${req.headers.authorization}`;
        console.log('🚀 ~ file: auth.middleware.ts ~ line 14 ~ AuthMiddleware ~ use ~ token', token);

        // if (
        //     (process.env.MASTER_ACCESS === 'YES' || process.env.MASTER_ACCESS === 'true') &&
        //     token.replace('Bearer ', '') === process.env.MASTER_ACCESS_KEY
        // ) {
        //     req.headers.token = JSON.parse(JSON.stringify({ role: Roles.ADMIN }));
        //     return next();
        // }

        if (!token || !token.startsWith('Bearer ')) {
            const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
            const errors = throwVerificationErrorMsg(MESSAGE, CODE);

            return res.status(401).send({
                success: false,
                message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                errors: new ErrorHttpResponse(errors).generate()
            });
        } else {
            token = token.replace('Bearer ', '');

            if (await new TokenService().verifyToken(token)) {
                const decoded: any = await new TokenService().decodeToken(token);

                if (decoded === null) {
                    const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
                    const errors = throwVerificationErrorMsg(MESSAGE, CODE);

                    return res.status(401).send({
                        success: false,
                        message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                        code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                        errors: new ErrorHttpResponse(errors).generate()
                    });
                } else {
                    // TODO : refactor when use use multiple subject of token
                    // const tokenInfo = await new RedisService().getToken(decoded.email);

                    // if (!tokenInfo || JSON.parse(tokenInfo).tokenId !== decoded.tokenId) {
                    //     const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
                    //     const errors = throwVerificationErrorMsg(MESSAGE, CODE);
                    //     return res.status(401).send({
                    //         success: false,
                    //         message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                    //         code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                    //         errors: new ErrorHttpResponse(errors).generate()
                    //     });
                    // } else {
                    //     req.headers.token = decoded;
                    //     return next();
                    // }

                    req.headers.token = decoded;
                    return next();
                }
            } else {
                token = token.replace('Bearer ', '');
                // const redisInfo = await new RedisService().getToken(token);
                // if (redisInfo) {
                //     const decoded = JSON.parse(redisInfo);
                //     if (decoded.subject !== TOKEN_CONSTANTS.SUBJECT.LOGIN) {
                //         const addDecodedToken = (): void => {
                //             req.headers.token = decoded;
                //             return next();
                //         };
                //         switch (true) {
                //             case req.url === auth.VERIFY_TOKEN: {
                //                 addDecodedToken();
                //                 break;
                //             }
                //             case decoded.subject === TOKEN_CONSTANTS.SUBJECT.REFRESH_TOKEN && req.url === auth.TOKEN: {
                //                 addDecodedToken();
                //                 break;
                //             }
                //             case decoded.subject === TOKEN_CONSTANTS.SUBJECT.FORGOT_PASSWORD &&
                //                 req.url === auth.RESET_PASSWORD: {
                //                 addDecodedToken();
                //                 break;
                //             }
                //             case decoded.subject === TOKEN_CONSTANTS.SUBJECT.REGISTER_REQUEST &&
                //                 req.url === auth.SET_PASSWORD: {
                //                 addDecodedToken();
                //                 break;
                //             }
                //             case decoded.subject === TOKEN_CONSTANTS.SUBJECT.EMPLOYEE_REQUEST &&
                //                 req.url === auth.SET_PASSWORD: {
                //                 addDecodedToken();
                //                 break;
                //             }
                //             default: {
                //                 const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
                //                 const errors = throwVerificationErrorMsg(MESSAGE, CODE);
                //                 res.status(401).send({
                //                     success: false,
                //                     message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                //                     code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                //                     errors: new ErrorHttpResponse(errors).generate()
                //                 });
                //                 break;
                //             }
                //         }
                //     }
                // } else {
                //     const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
                //     const errors = throwVerificationErrorMsg(MESSAGE, CODE);
                //     res.status(401).send({
                //         success: false,
                //         message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                //         code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                //         errors: new ErrorHttpResponse(errors).generate()
                //     });
                // }
                const decoded = JSON.parse(token);
                req.headers.token = decoded;
                return next();
            }
        }
    }
}

export const authentication = () => new AuthMiddleware().use;
