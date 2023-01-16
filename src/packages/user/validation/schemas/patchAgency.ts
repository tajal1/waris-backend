import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                domain: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(2000, (object: any) => {
                        const minMax = 'MAX characters should be 2000';
                        return { minMax, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
