export type TPartnerAccountExperience = {
    id: number;
    partnerAccountId: number;
    company: string;
    startDate: string;
    endDate?: string;
    isStillWorking?: boolean;
    jobTitle: string;
    contractType: string;
    agency: string;
};
