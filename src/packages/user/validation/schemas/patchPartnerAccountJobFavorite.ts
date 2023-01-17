import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerAccountJobFavoriteValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobId: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
