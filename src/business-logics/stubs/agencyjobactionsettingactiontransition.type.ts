export type TAgencyJobActionSettingActionTransition = {
    id: number;
    agencyJobActionSettingId: number;
    name: string;
    destJobProgressStageStateId: number;
    choices?: string;
    comment?: string;
    agencyMessageTemplateId: number;
};
