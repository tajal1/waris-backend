import { validatorConstant, RISK_STATUS } from '../../types/validatorConstant';
import dayjs from 'dayjs';
import * as Yup from 'yup';

export const putAgentAccountAgencyRolePermissionValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                agencyRolePermissionId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .nullable()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
            })
        }
    },
    method: 'PUT'
};
