import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postRolePermissionValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                resourceType: Yup.mixed<string>()
                    .oneOf(Object.values(['api', 'model', 'file']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                resource: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(64, (object: any) => {
                        const minMax = 'MAX characters should be 64';
                        return { minMax, attribute: object.path };
                    }),
                action: Yup.mixed<string>()
                    .oneOf(Object.values(['all', 'get', 'post', 'put', 'patch', 'delete']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                attributes: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.MIXED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
