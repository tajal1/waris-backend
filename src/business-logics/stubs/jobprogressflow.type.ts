export type TJobProgressFlow = {
    id: number;
    jobProgressId: number;
    agencyJobActionSettingId: number;
    previousJobProgressFlowId: number;
    action: string;
    choices: string;
    comments: string;
    authorAccountAgencyId: number;
    lastUpdateUserId: number;
    lastUpdateUserGroup: string;
};
