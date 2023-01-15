import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const patchMeetingScheduleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                partnerAccountAgencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                agencyClientId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                agencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                jobId: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                jobProgressID: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                meetingUId: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                type: Yup.mixed<string>()
                    .oneOf(Object.values(['counseling', 'interview']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                format: Yup.mixed<string>()
                    .oneOf(Object.values(['online', 'physical']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                scheduleRangeStart: Yup.string().nullable(),
                scheduleRangeEnd: Yup.string().nullable(),
                startTime: Yup.string().nullable(),
                minuteDuration: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                prepMinuteDuration: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                reviewMinuteDuration: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isAgentAppearing: Yup.boolean().nullable(),
                status: Yup.mixed<string>()
                    .oneOf(
                        Object.values([
                            'partnerConfirming',
                            'interviewOk',
                            'coordinating',
                            'scheduled',
                            'done',
                            'canceled'
                        ]),
                        (object: any) => {
                            return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                        }
                    )
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                partnerStatus: Yup.mixed<string>()
                    .oneOf(
                        Object.values([
                            'intentionConfirming',
                            'interviewOk',
                            'interviewDeclined',
                            'waitingForTimeSlot',
                            'timeSlotSet',
                            'confirmed',
                            'canceled',
                            'done'
                        ]),
                        (object: any) => {
                            return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                        }
                    )
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                partnerDeclineReason: Yup.string().nullable(),
                clientStatus: Yup.mixed<string>()
                    .oneOf(
                        Object.values(['waitingForTimeSlot', 'timeSlotSet', 'confirmed', 'canceled', 'done']),
                        (object: any) => {
                            return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                        }
                    )
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                clientDeclineReason: Yup.string().nullable(),
                publicAccessPassword: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(20, (object: any) => {
                        const minMax = 'MAX characters should be 20';
                        return { minMax, attribute: object.path };
                    })
                    .nullable(),
                interviewInfo: Yup.string().nullable(),
                clientContactName: Yup.string().nullable(),
                emergencyContactDetails: Yup.string().nullable(),
                remarks: Yup.string().nullable()
            })
        }
    },
    method: 'PATCH'
};
