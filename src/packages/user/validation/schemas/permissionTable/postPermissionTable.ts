import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postPermissionTableValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                name: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                attributes: Yup.string()
            })
        }
    },
    method: 'POST'
};
