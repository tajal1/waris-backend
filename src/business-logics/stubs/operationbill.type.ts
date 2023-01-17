export type TOperationBill = {
    contractId: number;
    partnerAccountAgencyId: number;
    agencyId: number;
    jobId: number;
    agencyClientId: number;
    operationBillUID: string;
    isDraft: boolean;
    opsReportFileURL: string;
    filingDate: string;
    opsPeriodStart: string;
    opsPeriodEnd: string;
    reviewStatus: string;
    remarks: string;
    isNoConsumptionTax: boolean;
    isNoWithholdingTax: boolean;
    withholdingTaxRates: string;
    file: string;
};
