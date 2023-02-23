export type TJobProgress = {
    id: number;
    jobId: string;
    quotationId?: number;
    agencyId: number;
    agencyClientId: number;
    salesAgentAccountAgencyId: number;
    counselorAgentAccountAgencyId: number;
    partnerAccountAgencyId: number;
    isRecommended: boolean;
    latestJobProgressFlowId?: number;
};
