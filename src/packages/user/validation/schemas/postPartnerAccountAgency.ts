import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postPartnerAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'POST'
};
