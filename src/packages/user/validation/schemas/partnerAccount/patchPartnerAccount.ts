import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerAccountValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                partnerId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                password: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                lastLogin: Yup.number().nullable()
            })
        }
    },
    method: 'PATCH'
};
