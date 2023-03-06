import * as Yup from 'yup'

export const postAgentAccountRoleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({})
        }
    },
    method: 'POST'
}
