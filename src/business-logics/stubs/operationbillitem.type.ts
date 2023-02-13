export type TOperationBillItem = {
    id: number;
    operationBillId: number;
    type: string;
    name: string;
    unitPrice: number;
    isTaxedUnitPrice: boolean;
    quantity: number;
    unit: string;
    taxRate: number;
    tax: number;
    price: number;
    remarks: string;
};
