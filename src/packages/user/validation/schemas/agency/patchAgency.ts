import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                domain: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
