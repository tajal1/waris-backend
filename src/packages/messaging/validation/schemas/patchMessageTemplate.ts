import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchMessageTemplateValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                name: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                tag: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable(),
                isDefault: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                status: Yup.mixed<string>()
                    .oneOf(Object.values(['active', 'inactive']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                msgTitle: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                msgBody: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                authorAgentAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                lastUpdateAgentAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
