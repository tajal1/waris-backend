import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchPermissionTableValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                name: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable(),
                type: Yup.mixed<string>()
                    .oneOf(Object.values(['api', 'model', 'file', 'page']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .nullable(),
                attributes: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
