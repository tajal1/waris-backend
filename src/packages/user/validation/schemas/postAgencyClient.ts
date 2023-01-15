import { validatorConstant, RISK_STATUS } from '../types/responseConstant';
import * as Yup from 'yup';

export const postAgencyClientValidator = {
    schema: {
        body: {
            yupSchema: Yup.object().shape({
                salesAgentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                companyName: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(50, (object: any) => {
                        const minMax = 'MAX characters should be 50';
                        return { minMax, attribute: object.path };
                    }),
                companyNameFurigana: Yup.string()
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(50, (object: any) => {
                        const minMax = 'MAX characters should be 50';
                        return { minMax, attribute: object.path };
                    }),
                clientUId: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                salesforceId: Yup.string().max(50, (object: any) => {
                    const minMax = 'MAX characters should be 50';
                    return { minMax, attribute: object.path };
                }),
                companyURL: Yup.string().max(2000, (object: any) => {
                    const minMax = 'MAX characters should be 2000';
                    return { minMax, attribute: object.path };
                }),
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
                    }),
                clientSourceComment: Yup.string(),
                isIntroducedByPartnerAgency: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                introducingPartnerAgency: Yup.string().max(50, (object: any) => {
                    const minMax = 'MAX characters should be 50';
                    return { minMax, attribute: object.path };
                }),
                companyOverview: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                companySlogan: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                zipCode: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(7, (object: any) => {
                        const minMax = 'MAX characters should be 7';
                        return { minMax, attribute: object.path };
                    }),
                address: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                estYear: Yup.string().typeError((object: any) => {
                    return { ...validatorConstant.DATE, attribute: object.path };
                }),
                numberOfEmployees: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                capital: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .max(15, (object: any) => {
                        const minMax = 'MAX characters should be 15';
                        return { minMax, attribute: object.path };
                    }),
                stockMarket: Yup.mixed<string>()
                    .oneOf(Object.values(['non_listing', 'prime', 'standard', 'growth', 'others']), (object: any) => {
                        return { ...validatorConstant.EMPTY_VALUE, attribute: object.path };
                    })
                    .typeError((object: any) => {
                        return { ...validatorConstant.MIXED, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                lastYearSales: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                industryMajor: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                industryMinor: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                phone: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.NUMBER, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    })
                    .max(15, (object: any) => {
                        const minMax = 'MAX characters should be 15';
                        return { minMax, attribute: object.path };
                    }),
                contactPreferenceNote: Yup.string(),
                monthEndDay: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                monthlyInvoiceDeadline: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                paymentMethod: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                monthlyPaymentDate: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                paymentRemark: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                isDisabled: Yup.boolean().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                createdAt: Yup.string().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                authorAgentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                }),
                updatedAt: Yup.string()
                    .typeError((object: any) => {
                        return { ...validatorConstant.DATE, attribute: object.path };
                    })
                    .required((object: any) => {
                        return { ...validatorConstant.REQUIRED, attribute: object.path };
                    }),
                lastUpdateAgentAccountAgencyId: Yup.number().required((object: any) => {
                    return { ...validatorConstant.REQUIRED, attribute: object.path };
                })
            })
        }
    },
    method: 'POST'
};
