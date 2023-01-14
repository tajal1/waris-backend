import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const postContractValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobProgressId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                contractType: Yup.mixed<string>()
                    .oneOf(Object.values(['fulltime', 'contract', 'dispatch', 'subcontracting']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                contractOpsType: Yup.mixed<string>()
                    .oneOf(
                        Object.values(['intro', 'innom', 're-outsource', 'planning-orders', 'others']),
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
                contractDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                opsPeriodStart: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                opsPeriodEnd: Yup.number().typeError((object: any) => {
                    return { ...validatorConstant.DATE, attribute: object.path };
                }),
                isFortyDayPriorAlert: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                alertDate: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.DATE, attribute: object.path };
                }),
                rewardUnit: Yup.mixed<string>()
                    .oneOf(Object.values(['annual', 'monthly', 'daily', 'hourly']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                rewardUnitRemarks: Yup.string().max(RISK_STATUS.MAX, (object: any) => {
                    return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                }),
                rewardPrice: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                manHoursUnit: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                manHours: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    }),
                opsDetails: Yup.string(),
                isExpensePayment: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                businessMemo: Yup.string().max(RISK_STATUS.MAX, (object: any) => {
                    return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                }),
                shouldCheckOpsReport: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isNoWithholdingTax: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isDirectEmployment: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isPhysicalWork: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                billingMemo: Yup.string(),
                isBelowSixMonthsWork: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                cannotRetireUntilDate: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.DATE, attribute: object.path };
                }),
                retirementDate: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.DATE, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
