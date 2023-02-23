export const quotations = {
    GET_QUOTATION: '/api/quotations/:id',
    PUT_QUOTATION: '/api/quotations/:id',
    POST_QUOTATION: '/api/quotations',
    PATCH_QUOTATION: '/api/quotations/:id',
    DELETE_QUOTATION: '/api/quotations/:id',
    GET_QUOTATIONS: '/api/quotations'
};
export const quotationItems = {
    GET_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    PUT_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    POST_QUOTATIONITEM: '/api/quotations/:quotationId/items',
    PATCH_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    DELETE_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    GET_QUOTATIONITEMS: '/api/quotations/:quotationId/items'
};
export const saleBills = {
    GET_SALEBILL: '/api/sale_bills/:id',
    PUT_SALEBILL: '/api/sale_bills/:id',
    POST_SALEBILL: '/api/sale_bills',
    PATCH_SALEBILL: '/api/sale_bills/:id',
    DELETE_SALEBILL: '/api/sale_bills/:id',
    GET_SALEBILLS: '/api/sale_bills'
};
export const saleBillMonths = {
    GET_SALEBILLMONTH: '/api/sale_bills/:saleBillId/months/:id',
    PUT_SALEBILLMONTH: '/api/sale_bills/:saleBillId/months/:id',
    POST_SALEBILLMONTH: '/api/sale_bills/:saleBillId/months',
    PATCH_SALEBILLMONTH: '/api/sale_bills/:saleBillId/months/:id',
    DELETE_SALEBILLMONTH: '/api/sale_bills/:saleBillId/months/:id',
    GET_SALEBILLMONTHS: '/api/sale_bills/:saleBillId/months'
};
export const purchaseOrders = {
    GET_PURCHASEORDER: '/api/purchase_orders/:id',
    PUT_PURCHASEORDER: '/api/purchase_orders/:id',
    POST_PURCHASEORDER: '/api/purchase_orders',
    PATCH_PURCHASEORDER: '/api/purchase_orders/:id',
    DELETE_PURCHASEORDER: '/api/purchase_orders/:id',
    GET_PURCHASEORDERS: '/api/purchase_orders'
};
export const purchaseOrderItems = {
    GET_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    PUT_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    POST_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items',
    PATCH_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    DELETE_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    GET_PURCHASEORDERITEMS: '/api/purchase_orders/:purchaseOrderId/items'
};
export const operationBills = {
    GET_OPERATIONBILL: '/api/operation_bills/:id',
    PUT_OPERATIONBILL: '/api/operation_bills/:id',
    POST_OPERATIONBILL: '/api/operation_bills',
    PATCH_OPERATIONBILL: '/api/operation_bills/:id',
    DELETE_OPERATIONBILL: '/api/operation_bills/:id',
    GET_OPERATIONBILLS: '/api/operation_bills'
};
export const operationBillItems = {
    GET_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    PUT_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    POST_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items',
    PATCH_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    DELETE_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    GET_OPERATIONBILLITEMS: '/api/operation_bills/:operationBillId/items'
};
export const partnerInvoices = {
    GET_PARTNERINVOICE: '/api/partner_invoices/:id',
    PUT_PARTNERINVOICE: '/api/partner_invoices/:id',
    POST_PARTNERINVOICE: '/api/partner_invoices',
    PATCH_PARTNERINVOICE: '/api/partner_invoices/:id',
    DELETE_PARTNERINVOICE: '/api/partner_invoices/:id',
    GET_PARTNERINVOICES: '/api/partner_invoices'
};
export const partnerInvoiceOperationBills = {
    GET_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:id',
    PUT_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:id',
    POST_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills',
    PATCH_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:id',
    DELETE_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:id',
    GET_PARTNERINVOICEOPERATIONBILLS: '/api/partner_invoices/:partnerInvoiceId/operation_bills'
};
export const quotationPartners = {
    GET_QUOTATIONPARTNER: '/api/quotations/:quotationId/partners/:id',
    PUT_QUOTATIONPARTNER: '/api/quotations/:quotationId/partners/:id',
    POST_QUOTATIONPARTNER: '/api/quotations/:quotationId/partners',
    PATCH_QUOTATIONPARTNER: '/api/quotations/:quotationId/partners/:id',
    DELETE_QUOTATIONPARTNER: '/api/quotations/:quotationId/partners/:id',
    GET_QUOTATIONPARTNERS: '/api/quotations/:quotationId/partners'
};
