import { NextFunction, Request, Response } from 'express';
import { schemaConfig } from './config/schemaPathConfig';
import { validatePayload } from './schemaValidator';
import { CodedError, CustomError } from './error/customError.service';
import { ErrorHttpResponse } from './error/errorHttpResponse.service';
import { responseConstant } from './error/response.constant';
import pluralize from 'pluralize';

const defaultPropertiesToValidate = ['params', 'body', 'query', 'headers'];
const urls = require('../routes/urls');

const permutations = (array: any) => {
    if (array.length <= 2) return array.length === 2 ? [array, [array[1], array[0]]] : [array];
    return array.reduce(
        (acc: any, item: any, i: any) =>
            acc.concat(permutations([...array.slice(0, i), ...array.slice(i + 1)]).map((val: any) => [item, ...val])),
        []
    );
};
const getApiModule = (url: string, method: string): string => {
    let urlExists = '';
    let compareModels = [];
    // split url to extract model name componets
    let urlSplit = url.split('/');
    //TODO: Optimize loop and remove constant id from url
    //Find out compareModels from urlSplit
    for (let i = 2; i < urlSplit.length; ) {
        if (urlSplit[i].includes('_')) {
            const modelNames = urlSplit[i].split('_');

            // all model names are in small case characters
            // last model name is in plural, make it singular
            modelNames[modelNames.length - 1] = pluralize.singular(modelNames[modelNames.length - 1]);

            // change model names from index 1 to rest with first char uppercase
            for (let i = 1; i < modelNames.length; i++) {
                modelNames[i] = modelNames[i].charAt(0).toUpperCase() + modelNames[i].slice(1);
            }
            compareModels.push(modelNames.join(''));
        } else {
            const modelName = pluralize.singular(urlSplit[i]);
            compareModels.push(modelName);
        }
        i += 2;
    }

    // [["agency", "partneraccount"], ["partneraccount", "agency"]]
    const possibleModelNameCombinations = permutations(compareModels);

    //check this req url is exists in urls
    for (let j = 0; j < possibleModelNameCombinations.length; j++) {
        // the url name
        const urlName = method + '_' + possibleModelNameCombinations[j].join('').toUpperCase();

        // change table names from index 1 to rest with first char uppercase
        for (let i = 1; i < possibleModelNameCombinations[j].length; i++) {
            possibleModelNameCombinations[j][i] =
                possibleModelNameCombinations[j][i].charAt(0).toUpperCase() +
                possibleModelNameCombinations[j][i].slice(1);
        }
        possibleModelNameCombinations[j][possibleModelNameCombinations[j].length - 1] = pluralize.plural(
            possibleModelNameCombinations[j][possibleModelNameCombinations[j].length - 1]
        );
        // the api group
        const apiGroup = possibleModelNameCombinations[j].join('');

        if (urls?.[apiGroup]?.[urlName]) {
            return urls?.[apiGroup]?.[urlName];
        }
    }
    return '';
};

const isAuthorizeUrlSchema = (url: string): boolean => {
    const { SET_PASSWORD, RESET_PASSWORD, UPDATE_ME } = urls.auth;
    return url === SET_PASSWORD || url === RESET_PASSWORD || url === UPDATE_ME;
};

const getHeaderRole = (req: Request): string => {
    const headers = req.headers;
    const token: any = headers.token;
    return token?.role;
};

export const validate = () => async (req: Request, res: Response, next: NextFunction) => {
    let urlForSchema: string = getApiModule(req.url, req.method);

    if (urlForSchema.length !== 0) {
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
            } else {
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
                    code: responseConstant.COMMON.VALIDATION.FAILED.CODE,
                    message: responseConstant.COMMON.VALIDATION.FAILED.MESSAGE,
                    errors: validationErrors
                });
            }
        } else {
            return next();
        }
    } else {
        const errors: [CodedError] = [
            {
                msg: responseConstant.COMMON.REQUEST_UNDEFINED.MASSAGE,
                code: responseConstant.COMMON.REQUEST_UNDEFINED.CODE
            }
        ];

        const error = new CustomError(errors);

        return res.status(400).send({
            success: false,
            message: responseConstant.COMMON.API_NOTFOUND.MESSAGE,
            code: responseConstant.COMMON.API_NOTFOUND.CODE,
            errors: new ErrorHttpResponse(error).generate()
        });
    }
};
