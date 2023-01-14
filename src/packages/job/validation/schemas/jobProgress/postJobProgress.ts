import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postJobProgressValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobId: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                quotationId: Yup.number(),
                agencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                agencyClientId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                partnerAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isRecommended: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                latestJobProgressFlowId: Yup.number()
            })
        }
    },
    method: 'POST'
};
