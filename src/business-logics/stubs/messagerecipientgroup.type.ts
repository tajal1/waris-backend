export type TMessageRecipientGroup = {
    id: number;
    agencyId: number;
    name: string;
    accessGroups: string;
    receiverAgentAccountAgencyIds?: string;
    status: string;
    isDefault: boolean;
};
