import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerContractIntentionValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobProgressId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable(),
                partnerAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable(),
                opsPeriodStart: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                opsPeriodEnd: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                isIntended: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
