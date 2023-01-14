import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postPartnerValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                email: Yup.string()
                    .email((object: any) => {
                        return { ...validatorConstant.EMAIL, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                isEmailVerified: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isAgreedTerms: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isAgreedPDSTerms: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
