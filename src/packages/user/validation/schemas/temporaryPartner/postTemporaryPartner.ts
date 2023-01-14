import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postTemporaryPartnerValidator = {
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
                isAgreedTerms: Yup.boolean(),
                isAgreedPDSTerms: Yup.boolean()
            })
        }
    },
    method: 'POST'
};
