import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchSaleBillMonthValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                expectedBillingDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                billAmount: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                expAmount: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                memo: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable(),
                isSaleRequestConfirmed: Yup.boolean()
                    .typeError((object: any) => {
                        return { ...validatorConstant.BOOLEAN, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isProcessed: Yup.boolean()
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
    method: 'PATCH'
};
