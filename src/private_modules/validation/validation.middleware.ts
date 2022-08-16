import { NextFunction, Request, Response } from 'express';
import { schemaConfig } from './config/schemaPathConfig';
import { validatePayload } from './schemaValidator';
import { CodedError, CustomError } from '../error/customError.service';
import { ErrorHttpResponse } from '../error/errorHttpResponse.service';
import { VALIDATION_CONSTANTS } from './schemas/validation.constants';

const defaultPropertiesToValidate = ['params', 'body', 'query', 'headers'];
const UrlPattern = require('url-pattern');
// const urls = require('../routes/urls');
const urls = require('./../../packages/user/routes/urls');

const getApiModule = (url: string): string => {
    return url.split('/')[2]?.split('?')[0];
};

const isAuthorizeUrlSchema = (url: string): boolean => {
    const { SET_PASSWORD, RESET_PASSWORD, UPDATE_ME } = urls.auth;
    return url === SET_PASSWORD || url === RESET_PASSWORD || url === UPDATE_ME;
};

const getHeaderRole = (req: Request): string => {
    const headers = req.headers as any;
    const token: any = headers.token;
    return token?.role;
};
export const validate = () => async (req: Request, res: Response, next: NextFunction) => {
    const apiModule = getApiModule(req.url);

    if (apiModule) {
        const urlMatch = urls?.[apiModule];

        if (!urlMatch) {
            const errors = [
                {
                    msg: VALIDATION_CONSTANTS.REQUEST_UNDEFINED.MASSAGE,
                    code: VALIDATION_CONSTANTS.REQUEST_UNDEFINED.CODE
                }
            ];

            return res.status(403).send({
                success: false,
                message: VALIDATION_CONSTANTS.API_NOTFOUND.MESSAGE,
                code: VALIDATION_CONSTANTS.API_NOTFOUND.CODE,
                errors
            });
        }

        const apiModuleUrls = Object.values(urls?.[apiModule]);

        let urlForSchema: string = '';
        for (let index = 0; index < apiModuleUrls.length; index++) {
            if (new UrlPattern(apiModuleUrls[index]).match(req.url.split('?')[0]) !== null) {
                urlForSchema += apiModuleUrls[index];
                break;
            }
        }

        let schema: any = null;

        if (isAuthorizeUrlSchema(urlForSchema)) {
            req.body.role = getHeaderRole(req);
        }

        const method = req.method.toUpperCase();
        const schemaUrl = schemaConfig[`${method}_${urlForSchema}`];

        if (schemaUrl?.method === method) {
            schema = schemaUrl;
        }

        if (schema) {
            const errors = await validatePayload({
                schemaValidator: schema,
                payload: req,
                propertiesToValidate: defaultPropertiesToValidate
            });

            if (!errors) {
                return next();
            }

            const validationErrors = [];

            if (Array.isArray(errors?.body)) {
                validationErrors.push({ type: 'body', values: errors?.body });
            }

            if (Array.isArray(errors?.headers)) {
                validationErrors.push({ type: 'headers', values: errors?.headers });
            }

            if (Array.isArray(errors?.query)) {
                validationErrors.push({ type: 'query', values: errors?.query });
            }

            return res.status(400).send({
                success: false,
                code: VALIDATION_CONSTANTS.FAILED.CODE,
                message: VALIDATION_CONSTANTS.FAILED.MESSAGE,
                errors: validationErrors
            });
        } else {
            return next();
        }
    } else {
        const errors: [CodedError] = [
            {
                msg: VALIDATION_CONSTANTS.REQUEST_UNDEFINED.MASSAGE,
                code: VALIDATION_CONSTANTS.REQUEST_UNDEFINED.CODE
            }
        ];

        const error = new CustomError(errors);

        return res.status(400).send({
            success: false,
            message: VALIDATION_CONSTANTS.API_NOTFOUND.MESSAGE,
            code: VALIDATION_CONSTANTS.API_NOTFOUND.CODE,
            errors: new ErrorHttpResponse(error).generate()
        });
    }
};
