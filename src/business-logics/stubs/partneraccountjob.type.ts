export type TPartnerAccountJob = {
    id: number;
    partnerAccountId: number;
    partnerAccountAgencyId: number;
    jobId: string;
    jobProgressId?: number;
    approach: string;
    expiry: string;
};
