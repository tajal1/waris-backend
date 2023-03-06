import * as Yup from 'yup'

export const putAgentAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PUT'
}
