import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchTemporaryPartnerValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                email: Yup.string()
                    .email((object: any) => {
                        return { ...validatorConstant.EMAIL, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isEmailVerified: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isAgreedTerms: Yup.boolean().nullable(),
                isAgreedPDSTerms: Yup.boolean().nullable()
            })
        }
    },
    method: 'PATCH'
};
