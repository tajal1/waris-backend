import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyChangeLogDetailValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                service: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                model: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                modelId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                logTimeStamp: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
