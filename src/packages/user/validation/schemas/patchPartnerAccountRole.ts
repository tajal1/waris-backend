import * as Yup from 'yup'

export const patchPartnerAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PATCH'
}
