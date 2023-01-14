import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postJobProgressMemoValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobProgressId: Yup.number(),
                remarks: Yup.string()
            })
        }
    },
    method: 'POST'
};
