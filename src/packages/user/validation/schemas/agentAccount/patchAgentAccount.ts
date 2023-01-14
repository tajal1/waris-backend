import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchAgentAccountValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentId: Yup.number()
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
                isDisabled: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
