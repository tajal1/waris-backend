import * as Yup from 'yup'

export const putAgentAccountAgencyValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'PUT'
}
