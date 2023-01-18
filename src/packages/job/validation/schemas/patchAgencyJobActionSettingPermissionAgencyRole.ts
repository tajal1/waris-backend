import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyJobActionSettingPermissionAgencyRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyRoleId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
