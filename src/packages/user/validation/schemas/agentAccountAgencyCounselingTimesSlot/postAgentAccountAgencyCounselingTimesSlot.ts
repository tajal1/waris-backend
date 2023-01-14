import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postAgentAccountAgencyCounselingTimesSlotValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                startTime: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                minuteDuration: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isBlocked: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
