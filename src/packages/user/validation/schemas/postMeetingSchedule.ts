import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postMeetingScheduleValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                partnerAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                agencyClientId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                agencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                jobId: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                jobProgressID: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                meetingUId: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                type: Yup.mixed<string>()
                    .oneOf(Object.values(['counseling', 'interview']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                format: Yup.mixed<string>()
                    .oneOf(Object.values(['online', 'physical']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                scheduleRangeStart: Yup.string(),
                scheduleRangeEnd: Yup.string(),
                startTime: Yup.string(),
                minuteDuration: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                prepMinuteDuration: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                reviewMinuteDuration: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isAgentAppearing: Yup.boolean(),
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
                    }),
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
                    }),
                partnerDeclineReason: Yup.string(),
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
                    }),
                clientDeclineReason: Yup.string(),
                publicAccessPassword: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(20, (object: any) => {
                        const minMax = 'MAX characters should be 20';
                        return { minMax, attribute: object.path };
                    }),
                interviewInfo: Yup.string(),
                clientContactName: Yup.string(),
                emergencyContactDetails: Yup.string(),
                remarks: Yup.string()
            })
        }
    },
    method: 'POST'
};
