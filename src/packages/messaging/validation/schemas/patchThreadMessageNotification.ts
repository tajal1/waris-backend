import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchThreadMessageNotificationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
