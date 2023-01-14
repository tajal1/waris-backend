import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchContractValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                jobProgressId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                contractType: Yup.mixed<string>()
                    .oneOf(Object.values(['fulltime', 'contract', 'dispatch', 'subcontracting']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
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
                    })
                    .nullable(),
                contractDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                opsPeriodStart: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                opsPeriodEnd: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                isFortyDayPriorAlert: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                alertDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                rewardUnit: Yup.mixed<string>()
                    .oneOf(Object.values(['annual', 'monthly', 'daily', 'hourly']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                rewardUnitRemarks: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                rewardPrice: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                manHoursUnit: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                manHours: Yup.number()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                opsDetails: Yup.string().nullable(),
                isExpensePayment: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                businessMemo: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                shouldCheckOpsReport: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isNoWithholdingTax: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isDirectEmployment: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isPhysicalWork: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                billingMemo: Yup.string().nullable(),
                isBelowSixMonthsWork: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                cannotRetireUntilDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                retirementDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
