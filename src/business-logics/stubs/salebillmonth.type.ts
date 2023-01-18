export type TSaleBillMonth = {
    saleBillId: number;
    expectedBillingDate: string;
    billAmount: number;
    expAmount: number;
    memo: string;
    isSaleRequestConfirmed: boolean;
    isProcessed: boolean;
};
