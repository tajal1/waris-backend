import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchJobProgressMemoValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                remarks: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
