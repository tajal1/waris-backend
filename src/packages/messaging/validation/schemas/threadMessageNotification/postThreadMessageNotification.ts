import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postThreadMessageNotificationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                threadMessageId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                agentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
