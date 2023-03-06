import * as Yup from 'yup'

export const patchAgentAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PATCH'
}
