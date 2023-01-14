import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const putPermissionTableValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                name: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                attributes: Yup.string().nullable()
            })
        }
    },
    method: 'PUT'
};
