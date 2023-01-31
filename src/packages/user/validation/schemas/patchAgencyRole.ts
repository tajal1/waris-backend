import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                isDisabled: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
