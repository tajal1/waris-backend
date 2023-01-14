import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const putJobProgressMemoValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobProgressId: Yup.number().nullable(),
                remarks: Yup.string().nullable()
            })
        }
    },
    method: 'PUT'
};
