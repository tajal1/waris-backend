import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postPartnerAccountResumeValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                partnerAccountId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                fileName: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                tags: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                type: Yup.mixed<string>()
                    .oneOf(Object.values(['resume', 'cv']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                uploadDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                fileURL: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
