import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyRolePermissionValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                rolePermissionId: Yup.number().nullable(),
                roleId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isDisabled: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
