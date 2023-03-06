import * as Yup from 'yup'

export const patchAgentAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PATCH'
}
