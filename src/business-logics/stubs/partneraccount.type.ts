export type TPartnerAccount = {
    id: number;
    partnerId: number;
    password: string;
    salt: string;
    domain: string;
    lastLogin?: number;
};
