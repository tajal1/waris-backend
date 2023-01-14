import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postAgentAccountAgencyRolePermissionValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                agencyRolePermissionId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
