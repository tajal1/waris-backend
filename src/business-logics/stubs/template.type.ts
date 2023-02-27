export type TTemplate = {
    id: number;
    agencyId: number;
    name: string;
    tag?: string;
    isDefault: boolean;
    status: string;
    msgTitle: string;
    msgBody: string;
    authorAgentAccountAgencyId: number;
    lastUpdateAgentAccountAgencyId: number;
};
