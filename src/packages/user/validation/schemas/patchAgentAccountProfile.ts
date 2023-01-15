import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgentAccountProfileValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                name: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(15, (object: any) => {
                        const minMax = 'MAX characters should be 15';
                        return { minMax, attribute: object.path };
                    })
                    .nullable(),
                profileImageURL: Yup.string()
                    .max(50, (object: any) => {
                        const minMax = 'MAX characters should be 50';
                        return { minMax, attribute: object.path };
                    })
                    .nullable(),
                salesforceId: Yup.string()
                    .max(50, (object: any) => {
                        const minMax = 'MAX characters should be 50';
                        return { minMax, attribute: object.path };
                    })
                    .nullable(),
                agentUID: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
