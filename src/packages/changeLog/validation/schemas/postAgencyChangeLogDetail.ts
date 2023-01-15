import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postAgencyChangeLogDetailValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                service: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                model: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                modelId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                logTimeStamp: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
