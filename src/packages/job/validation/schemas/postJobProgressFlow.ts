import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postJobProgressFlowValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyJobActionSettingId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                previousJobProgressFlowId: Yup.number().typeError((object: any) => {
                    return { ...validatorConstant.NUMBER, attribute: object.path };
                }),
                action: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.STRING, attribute: object.path };
                }),
                choices: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.MIXED, attribute: object.path };
                }),
                comments: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.STRING, attribute: object.path };
                }),
                authorAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                lastUpdateUserId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                lastUpdateUserGroup: Yup.mixed<string>()
                    .oneOf(Object.values(['system', 'agent', 'partner']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
            })
        }
    },
    method: 'POST'
};
