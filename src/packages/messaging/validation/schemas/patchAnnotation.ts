import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAnnotationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                placeHolder: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable(),
                variable: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
