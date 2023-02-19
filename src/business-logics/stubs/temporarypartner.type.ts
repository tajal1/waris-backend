export type TTemporaryPartner = {
    id: number;
    email: string;
    isEmailVerified?: boolean;
    isAgreedTerms: boolean;
    isAgreedPDSTerms: boolean;
    agencyId?:number;
};
