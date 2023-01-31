import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postPartnerAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                counselorAgentAccountAgencyId: Yup.number().typeError((object: any) => {
                    return { ...validatorConstant.NUMBER, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
