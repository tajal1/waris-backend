export type TJobProgress = {
    id: number;
    jobId: string;
    quotationId: number;
    agencyId: number;
    agencyClientId: number;
    partnerAccountAgencyId: number;
    isRecommended: boolean;
    latestJobProgressFlowId: number;
};
