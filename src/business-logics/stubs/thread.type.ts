export type TThread = {
    id: number;
    agencyId: number;
    name?: string;
    ownerId: number;
    group: string;
    messageRecipientGroupId?: number;
    filterTag?: string;
};
