import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const putAgentAccountProfileSharingValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                sharedAgentAccountProfileId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PUT'
};
