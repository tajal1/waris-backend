import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postAgentAccountProfileValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                name: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    }),
                profileImageURL: Yup.string().max(RISK_STATUS.MAX, (object: any) => {
                    return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                }),
                salesforceId: Yup.string().max(RISK_STATUS.MAX, (object: any) => {
                    return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                }),
                agentUID: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
