import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                counselorAgentAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
