import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postThreadValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                name: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.STRING, attribute: object.path };
                }),
                ownerId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                group: Yup.mixed<string>()
                    .oneOf(Object.values(['system', 'agent', 'partner']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                messageRecipientGroupId: Yup.number().typeError((object: any) => {
                    return { ...validatorConstant.NUMBER, attribute: object.path };
                }),
                filterTag: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.STRING, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
