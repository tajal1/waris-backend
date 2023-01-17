import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postPartnerAccountValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                password: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(120, (object: any) => {
                        const minMax = 'MAX characters should be 120';
                        return { minMax, attribute: object.path };
                    }),
                lastLogin: Yup.number().typeError((object: any) => {
                    return { ...validatorConstant.NUMBER, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
