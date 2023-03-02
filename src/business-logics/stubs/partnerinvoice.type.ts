export type TPartnerInvoice = {
    id: number;
    jobId: string;
    agencyId: number;
    partnerAccountAgencyId: number;
    partnerInvoiceUID: string;
    isDraft: boolean;
    reviewStatus?: string;
    issuanceDate?: string;
    remarks?: string;
};
