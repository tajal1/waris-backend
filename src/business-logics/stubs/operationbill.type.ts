export type TOperationBill = {
    id: number
    contractId: number
    partnerAccountAgencyId: number
    agencyId: number
    jobId: string
    agencyClientId: number
    operationBillUID: string
    isDraft: boolean
    opsReportFileURL?: string
    filingDate: string
    opsPeriodStart: string
    opsPeriodEnd: string
    reviewStatus?: string
    remarks?: string
    isNoConsumptionTax: boolean
    isNoWithholdingTax: boolean
    withholdingTaxRates?: string
    file?: string
}
