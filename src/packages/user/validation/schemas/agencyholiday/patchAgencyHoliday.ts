import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyHolidayValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyId: Yup.number().nullable(),
                startDate: Yup.string().nullable(),
                startTime: Yup.string().nullable(),
                endTime: Yup.string().nullable(),
                isAllDay: Yup.boolean().nullable(),
                repeat: Yup.mixed<string>()
                    .oneOf(Object.values(['never', 'day', 'week', 'month', 'year']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                repeatCycle: Yup.number().nullable(),
                endDate: Yup.string().nullable()
            })
        }
    },
    method: 'PATCH'
};
