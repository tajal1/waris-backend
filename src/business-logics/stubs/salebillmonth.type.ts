export type TSaleBillMonth = {
    id: number;
    saleBillId: number;
    expectedBillingDate: string;
    billAmount: number;
    expenseAmount: number;
    memo?: string;
    isSaleRequestConfirmed: boolean;
    isProcessed: boolean;
};
