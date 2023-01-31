import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const putAgencyRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                isDisabled: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PUT'
};
