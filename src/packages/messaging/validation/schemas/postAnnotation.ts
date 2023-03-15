import { validatorConstant } from '../types/responseConstant'
import * as Yup from 'yup'

export const postAnnotationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                placeholder: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path }
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path }
                    }),
                variable: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path }
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path }
                    }),
                partnerAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path }
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path }
                    })
            })
        }
    },
    method: 'POST'
}
