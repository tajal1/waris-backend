import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgentAccountValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                password: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(20, (object: any) => {
                        const minMax = 'MAX characters should be 20';
                        return { minMax, attribute: object.path };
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
