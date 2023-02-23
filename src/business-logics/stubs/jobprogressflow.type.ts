export type TJobProgressFlow = {
    id: number;
    jobProgressId: number;
    agencyJobActionSettingId: number;
    previousJobProgressFlowId?: number;
    action?: string;
    choices?: string;
    comments?: string;
    authorAgentAccountAgencyId?: number;
    lastUpdateUserId: number;
    lastUpdateUserGroup: string;
};
