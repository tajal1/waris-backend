export type TQuotationItem = {
    id: number;
    quotationId: number;
    name: string;
    unitPrice: number;
    quantity: number;
    unit: string;
    isTaxed: boolean;
    taxRate: number;
    tax: number;
    price: number;
    remarks: string;
};
