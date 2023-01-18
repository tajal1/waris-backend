import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchPartnerAccountAgencyCounselingMemoValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                note: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.STRING, attribute: object.path };
                    })
                    .nullable(),
                date: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
