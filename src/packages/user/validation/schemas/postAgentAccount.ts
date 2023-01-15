import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postAgentAccountValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                password: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(120, (object: any) => {
                        const minMax = 'MAX characters should be 20';
                        return { minMax, attribute: object.path };
                    }),
                isDisabled: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
