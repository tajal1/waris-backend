export type TAgencyJobProgressStageState = {
    id: number;
    agencyJobProgressStageId: number;
    name: string;
    tag: string;
    notation: string;
    description?: string;
    isDefault: boolean;
    isDeletable: boolean;
};
