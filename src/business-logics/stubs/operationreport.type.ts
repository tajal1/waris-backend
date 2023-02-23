export type TOperationReport = {
    id: number;
    contractType: string;
    period: string;
    jobId: string;
    jobTitle: string;
    jobProgressId: number;
    agencyClientId: number;
    clientName: string;
    partnerAccountAgencyId: number;
    partnerName: string;
    status: string;
    remarks?: string;
};
