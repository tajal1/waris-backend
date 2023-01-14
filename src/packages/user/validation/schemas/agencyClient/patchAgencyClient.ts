import { validatorConstant, RISK_STATUS } from '../../types/responseConstant';
import * as Yup from 'yup';

export const patchAgencyClientValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                agencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                salesAgentAccountAgencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                companyName: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                companyNameFurigana: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                clientUId: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                salesforceId: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                companyURL: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                clientSourceName: Yup.mixed<string>()
                    .oneOf(
                        Object.values([
                            'others',
                            'seminar_events',
                            'referral',
                            'waris',
                            'media',
                            'internet',
                            'ad',
                            'call'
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
                clientSourceComment: Yup.string().nullable(),
                isIntroducedByPartnerAgency: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                introducingPartnerAgency: Yup.string()
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                companyOverview: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                companySlogan: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                zipCode: Yup.string()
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
                address: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                estYear: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .nullable(),
                numberOfEmployees: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                capital: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .max(RISK_STATUS.MAX, (object: any) => {
                        return { ...validatorConstant.MAX_RISK_STATUS, attribute: object.path };
                    })
                    .nullable(),
                stockMarket: Yup.mixed<string>()
                    .oneOf(Object.values(['non_listing', 'prime', 'standard', 'growth', 'others']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                lastYearSales: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                industryMajor: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                industryMinor: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                phone: Yup.string()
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
                contactPreferenceNote: Yup.string().nullable(),
                monthEndDay: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                monthlyInvoiceDeadline: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                paymentMethod: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                monthlyPaymentDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                paymentRemark: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                isDisabled: Yup.boolean()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                createdAt: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                authorAgentAccountAgencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                updatedAt: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable(),
                lastUpdateAgentAccountAgencyId: Yup.number()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .nullable()
            })
        }
    },
    method: 'PATCH'
};
