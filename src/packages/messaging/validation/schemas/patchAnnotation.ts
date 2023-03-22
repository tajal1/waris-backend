import { validatorConstant } from '../types/responseConstant'
import * as Yup from 'yup'

export const patchAnnotationValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                placeholder: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path }
                    })
                    .nullable(),
                variable: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path }
                    })
                    .nullable(),
                partnerAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path }
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
}
