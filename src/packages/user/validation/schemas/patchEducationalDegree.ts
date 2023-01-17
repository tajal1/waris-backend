import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchEducationalDegreeValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                name: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(128, (object: any) => {
                        const minMax = 'MAX characters should be 128';
                        return { minMax, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
