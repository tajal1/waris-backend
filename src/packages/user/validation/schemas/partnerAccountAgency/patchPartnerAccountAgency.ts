import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                partnerAccountId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                agencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
