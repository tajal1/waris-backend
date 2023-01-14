import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postAgencyHolidayValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyId: Yup.number(),
                startDate: Yup.string(),
                startTime: Yup.string(),
                endTime: Yup.string(),
                isAllDay: Yup.boolean(),
                repeat: Yup.mixed<string>()
                    .oneOf(Object.values(['never', 'day', 'week', 'month', 'year']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                repeatCycle: Yup.number(),
                endDate: Yup.string()
            })
        }
    },
    method: 'POST'
};
