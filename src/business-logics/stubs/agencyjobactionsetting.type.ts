export type TAgencyJobActionSetting = {
    id: number;
    srcJobProgressStageStateId: number;
    agencyJobActionSettingGroupId: number;
    name: string;
    type: string;
    description?: string;
    isNotCloseable: boolean;
};
