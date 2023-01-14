export type TJobProgressFlow = {
    jobProgressId: number;
    agencyJobActionSettingId: number;
    previousJobProgressFlowId: number;
    action: string;
    choices: string;
    comments: string;
    createdAt: string;
    authorAccountAgencyId: number;
    updatedAt: string;
    lastUpdateUserId: number;
    lastUpdateUserGroup: string;
};
