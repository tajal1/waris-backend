import { validatorConstant, RISK_STATUS } from '../../types/validatorConstant';
import dayjs from 'dayjs';
import * as Yup from 'yup';

export const patchPartnerAccountProfileEducationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                partnerAccountProfileId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                enrollmentYear: Yup.date()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                passingYear: Yup.date()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                school: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                department: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
            })
        }
    },
    method: 'PATCH'
};
