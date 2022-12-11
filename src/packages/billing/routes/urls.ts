export const quotations = {
    POST_QUOTATION: '/api/quotations',
    PUT_QUOTATION: '/api/quotations/:id',
    PATCH_QUOTATION: '/api/quotations/:id',
    GET_QUOTATIONS: '/api/quotations',
    GET_QUOTATION: '/api/quotations/:id',
    DELETE_QUOTATION: '/api/quotations/:id'
};
export const quotationItems = {
    POST_QUOTATIONITEM: '/api/quotations/:quotationId/items',
    PUT_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    PATCH_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    GET_QUOTATIONITEMS: '/api/quotations/:quotationId/items',
    GET_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id',
    DELETE_QUOTATIONITEM: '/api/quotations/:quotationId/items/:id'
};
export const saleBills = {
    POST_SALEBILL: '/api/sale_bills',
    PUT_SALEBILL: '/api/sale_bills/:id',
    PATCH_SALEBILL: '/api/sale_bills/:id',
    GET_SALEBILLS: '/api/sale_bills',
    GET_SALEBILL: '/api/sale_bills/:id',
    DELETE_SALEBILL: '/api/sale_bills/:id'
};
export const saleMonths = {
    POST_SALEMONTH: '/api/sale_bills/:saleBillId/months',
    PUT_SALEMONTH: '/api/sale_bills/:saleBillId/months/:id',
    PATCH_SALEMONTH: '/api/sale_bills/:saleBillId/months/:id',
    GET_SALEMONTHS: '/api/sale_bills/:saleBillId/months',
    GET_SALEMONTH: '/api/sale_bills/:saleBillId/months/:id',
    DELETE_SALEMONTH: '/api/sale_bills/:saleBillId/months/:id'
};
export const purchaseOrders = {
    POST_PURCHASEORDER: '/api/purchase_orders',
    PUT_PURCHASEORDER: '/api/purchase_orders/:id',
    PATCH_PURCHASEORDER: '/api/purchase_orders/:id',
    GET_PURCHASEORDERS: '/api/purchase_orders',
    GET_PURCHASEORDER: '/api/purchase_orders/:id',
    DELETE_PURCHASEORDER: '/api/purchase_orders/:id'
};
export const operationBills = {
    POST_OPERATIONBILL: '/api/operation_bills',
    PUT_OPERATIONBILL: '/api/operation_bills/:id',
    PATCH_OPERATIONBILL: '/api/operation_bills/:id',
    GET_OPERATIONBILLS: '/api/operation_bills',
    GET_OPERATIONBILL: '/api/operation_bills/:id',
    DELETE_OPERATIONBILL: '/api/operation_bills/:id'
};
export const operationBillItems = {
    POST_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items',
    PUT_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    PATCH_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    GET_OPERATIONBILLITEMS: '/api/operation_bills/:operationBillId/items',
    GET_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id',
    DELETE_OPERATIONBILLITEM: '/api/operation_bills/:operationBillId/items/:id'
};
export const partnerInvoices = {
    POST_PARTNERINVOICE: '/api/partner_invoices',
    PUT_PARTNERINVOICE: '/api/partner_invoices/:id',
    PATCH_PARTNERINVOICE: '/api/partner_invoices/:id',
    GET_PARTNERINVOICES: '/api/partner_invoices',
    GET_PARTNERINVOICE: '/api/partner_invoices/:id',
    DELETE_PARTNERINVOICE: '/api/partner_invoices/:id'
};
export const partnerInvoiceOperationBills = {
    POST_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:operationBillId',
    PUT_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:operationBillId',
    PATCH_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:operationBillId',
    GET_PARTNERINVOICEOPERATIONBILLS: '/api/partner_invoices/:partnerInvoiceId/operation_bills',
    GET_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:operationBillId',
    DELETE_PARTNERINVOICEOPERATIONBILL: '/api/partner_invoices/:partnerInvoiceId/operation_bills/:operationBillId'
};
export const purchaseOrderItems = {
    POST_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items',
    PUT_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    PATCH_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    GET_PURCHASEORDERITEMS: '/api/purchase_orders/:purchaseOrderId/items',
    GET_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id',
    DELETE_PURCHASEORDERITEM: '/api/purchase_orders/:purchaseOrderId/items/:id'
};
