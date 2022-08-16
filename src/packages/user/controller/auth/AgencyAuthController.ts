import { Response } from 'express';
import { AuthMiddleware } from './middleware/auth.middleware';
import { throwVerificationErrorMsg } from '../../../../private_modules/error/customErrorThrow.service';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
import { ErrorResponseTypes } from '../../../../private_modules/error/errorResponseTypes';
import { responseConstant } from '../../constants/response.constant';
import Auth from '../../model/auth/agencyAuth';
import TokenService from '../../../../private_modules/tokens/tokens';

export const login = async (req: any, res: any) => {
    new Auth()
        .login(req)
        .then((response: any) => {
            res.status(200).send({
                success: true,
                message: responseConstant.AUTH.LOGIN.SUCCESS.MESSAGE,
                code: responseConstant.AUTH.LOGIN.SUCCESS.CODE,
                data: response
            });
        })
        .catch((errors: any) => {
            const errorResponse: ErrorResponseTypes = {
                success: false,
                message: responseConstant.AUTH.LOGIN.ERROR.MESSAGE,
                code: responseConstant.AUTH.LOGIN.ERROR.CODE,
                errors: new ErrorHttpResponse(errors).generate()
            };

            res.status(400).send(errorResponse);
        });
};

export const logout = async (req: any, res: any) => {};

export const register = async (req: any, res: any) => {};

export const token = async (req: any, res: any) => {
    req = await authMiddleware(req, res);
    const decodeToken = req?.headers?.token;

    new Auth()
        .token(decodeToken)
        .then((response) => {
            res.status(200).send({
                success: true,
                message: responseConstant.AUTH.TOKEN.SUCCESS.MESSAGE,
                code: responseConstant.AUTH.TOKEN.SUCCESS.CODE,
                data: response
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
                code: responseConstant.AUTH.TOKEN.ERROR.CODE,
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const verifyToken = async (req: any, res: any) => {
    req = await authMiddleware(req, res);

    const isValid: any = await new Auth().verifyToken(req);

    if (isValid) {
        res.status(200).send({
            success: true,
            message: responseConstant.AUTH.TOKEN.VALID_TOKEN.MESSAGE,
            code: responseConstant.AUTH.TOKEN.VALID_TOKEN.CODE,
            data: null
        });
    } else {
        const errors = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
        const error = throwVerificationErrorMsg(errors.MESSAGE, errors.CODE);

        res.status(401).send({
            success: false,
            message: responseConstant.AUTH.TOKEN.INVALID_TOKEN.MESSAGE,
            code: responseConstant.AUTH.TOKEN.INVALID_TOKEN.CODE,
            errors: new ErrorHttpResponse(error).generate()
        });
    }
};

export const setPassword = async (req: any, res: any) => {};

export const resendVerificationToken = async (req: any, res: any) => {};

export const forgetPassword = async (req: any, res: any) => {};

export const resetPassword = async (req: any, res: any) => {};

export const getMe = async (req: any, res: any) => {
    req = await authMiddleware(req, res);
    const { email } = req?.headers?.token;

    new Auth()
        .getMe({ email })
        .then((response: any) => {
            res.status(200).send({
                success: true,
                message: responseConstant.AUTH.ME.SUCCESS.MESSAGE,
                code: responseConstant.AUTH.ME.SUCCESS.CODE,
                data: response
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: responseConstant.AUTH.ME.ERROR.MESSAGE,
                code: responseConstant.AUTH.ME.ERROR.CODE,
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

const authMiddleware = async (req: any, res: any) => {
    let token = `${req.headers.authorization}`;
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
        }

        req.headers.token = decoded;
    } else {
        const { MESSAGE, CODE } = responseConstant.AUTH.TOKEN.INVALID_TOKEN;
        const errors = throwVerificationErrorMsg(MESSAGE, CODE);

        return res.status(401).send({
            success: false,
            message: responseConstant.AUTH.TOKEN.ERROR.MESSAGE,
            code: responseConstant.AUTH.TOKEN.ERROR.CODE,
            errors: new ErrorHttpResponse(errors).generate()
        });
    }

    return req;
};

export const updateMe = async (req: any, res: any) => {};
