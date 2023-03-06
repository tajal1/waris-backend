import * as Yup from 'yup'

export const putPartnerAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PUT'
}
