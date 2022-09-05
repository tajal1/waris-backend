import { validatorConstant, RISK_STATUS } from '../../types/validatorConstant';
import dayjs from 'dayjs';
import * as Yup from 'yup';

export const postAgencyProfessionalSkillAgencySkillLevelValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyProfessionalSkillId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                agencySkillLevelId: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
            })
        }
    },
    method: 'POST'
};
