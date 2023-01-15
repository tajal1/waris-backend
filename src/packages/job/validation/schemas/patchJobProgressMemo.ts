import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchJobProgressMemoValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                remarks: Yup.string().nullable()
            })
        }
    },
    method: 'PATCH'
};
