import * as Yup from 'yup'

export const postPartnerAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'POST'
}
