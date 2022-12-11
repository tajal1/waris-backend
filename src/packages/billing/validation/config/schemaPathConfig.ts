import { quotations } from '../../routes/urls';
import { quotationItems } from '../../routes/urls';
import { saleBills } from '../../routes/urls';
import { saleMonths } from '../../routes/urls';
import { purchaseOrders } from '../../routes/urls';
import { operationBills } from '../../routes/urls';
import { operationBillItems } from '../../routes/urls';
import { partnerInvoices } from '../../routes/urls';
import { partnerInvoiceOperationBills } from '../../routes/urls';
import { purchaseOrderItems } from '../../routes/urls';
//import-urls

import { postQuotationValidator } from '../schemas/quotation/postQuotation';
import { putQuotationValidator } from '../schemas/quotation/putQuotation';
import { patchQuotationValidator } from '../schemas/quotation/patchQuotation';
import { postQuotationItemValidator } from '../schemas/quotationItem/postQuotationItem';
import { putQuotationItemValidator } from '../schemas/quotationItem/putQuotationItem';
import { patchQuotationItemValidator } from '../schemas/quotationItem/patchQuotationItem';
import { postSaleBillValidator } from '../schemas/saleBill/postSaleBill';
import { putSaleBillValidator } from '../schemas/saleBill/putSaleBill';
import { patchSaleBillValidator } from '../schemas/saleBill/patchSaleBill';
import { postSaleMonthValidator } from '../schemas/saleMonth/postSaleMonth';
import { putSaleMonthValidator } from '../schemas/saleMonth/putSaleMonth';
import { patchSaleMonthValidator } from '../schemas/saleMonth/patchSaleMonth';
import { postPurchaseOrderValidator } from '../schemas/purchaseOrder/postPurchaseOrder';
import { putPurchaseOrderValidator } from '../schemas/purchaseOrder/putPurchaseOrder';
import { patchPurchaseOrderValidator } from '../schemas/purchaseOrder/patchPurchaseOrder';
import { postOperationBillValidator } from '../schemas/operationBill/postOperationBill';
import { putOperationBillValidator } from '../schemas/operationBill/putOperationBill';
import { patchOperationBillValidator } from '../schemas/operationBill/patchOperationBill';
import { postOperationBillItemValidator } from '../schemas/operationBillItem/postOperationBillItem';
import { putOperationBillItemValidator } from '../schemas/operationBillItem/putOperationBillItem';
import { patchOperationBillItemValidator } from '../schemas/operationBillItem/patchOperationBillItem';
import { postPartnerInvoiceValidator } from '../schemas/partnerInvoice/postPartnerInvoice';
import { putPartnerInvoiceValidator } from '../schemas/partnerInvoice/putPartnerInvoice';
import { patchPartnerInvoiceValidator } from '../schemas/partnerInvoice/patchPartnerInvoice';
import { postPartnerInvoiceOperationBillValidator } from '../schemas/partnerInvoiceOperationBill/postPartnerInvoiceOperationBill';
import { putPartnerInvoiceOperationBillValidator } from '../schemas/partnerInvoiceOperationBill/putPartnerInvoiceOperationBill';
import { patchPartnerInvoiceOperationBillValidator } from '../schemas/partnerInvoiceOperationBill/patchPartnerInvoiceOperationBill';
import { postPurchaseOrderItemValidator } from '../schemas/purchaseOrderItem/postPurchaseOrderItem';
import { putPurchaseOrderItemValidator } from '../schemas/purchaseOrderItem/putPurchaseOrderItem';
import { patchPurchaseOrderItemValidator } from '../schemas/purchaseOrderItem/patchPurchaseOrderItem';
//import-schema

export const schemaConfig = {
    [`POST_${quotations.POST_QUOTATION}`]: postQuotationValidator,
    [`PUT_${quotations.PUT_QUOTATION}`]: putQuotationValidator,
    [`PATCH_${quotations.PATCH_QUOTATION}`]: patchQuotationValidator,
    [`POST_${quotationItems.POST_QUOTATIONITEM}`]: postQuotationItemValidator,
    [`PUT_${quotationItems.PUT_QUOTATIONITEM}`]: putQuotationItemValidator,
    [`PATCH_${quotationItems.PATCH_QUOTATIONITEM}`]: patchQuotationItemValidator,
    [`POST_${saleBills.POST_SALEBILL}`]: postSaleBillValidator,
    [`PUT_${saleBills.PUT_SALEBILL}`]: putSaleBillValidator,
    [`PATCH_${saleBills.PATCH_SALEBILL}`]: patchSaleBillValidator,
    [`POST_${saleMonths.POST_SALEMONTH}`]: postSaleMonthValidator,
    [`PUT_${saleMonths.PUT_SALEMONTH}`]: putSaleMonthValidator,
    [`PATCH_${saleMonths.PATCH_SALEMONTH}`]: patchSaleMonthValidator,
    [`POST_${purchaseOrders.POST_PURCHASEORDER}`]: postPurchaseOrderValidator,
    [`PUT_${purchaseOrders.PUT_PURCHASEORDER}`]: putPurchaseOrderValidator,
    [`PATCH_${purchaseOrders.PATCH_PURCHASEORDER}`]: patchPurchaseOrderValidator,
    [`POST_${operationBills.POST_OPERATIONBILL}`]: postOperationBillValidator,
    [`PUT_${operationBills.PUT_OPERATIONBILL}`]: putOperationBillValidator,
    [`PATCH_${operationBills.PATCH_OPERATIONBILL}`]: patchOperationBillValidator,
    [`POST_${operationBillItems.POST_OPERATIONBILLITEM}`]: postOperationBillItemValidator,
    [`PUT_${operationBillItems.PUT_OPERATIONBILLITEM}`]: putOperationBillItemValidator,
    [`PATCH_${operationBillItems.PATCH_OPERATIONBILLITEM}`]: patchOperationBillItemValidator,
    [`POST_${partnerInvoices.POST_PARTNERINVOICE}`]: postPartnerInvoiceValidator,
    [`PUT_${partnerInvoices.PUT_PARTNERINVOICE}`]: putPartnerInvoiceValidator,
    [`PATCH_${partnerInvoices.PATCH_PARTNERINVOICE}`]: patchPartnerInvoiceValidator,
    [`POST_${partnerInvoiceOperationBills.POST_PARTNERINVOICEOPERATIONBILL}`]: postPartnerInvoiceOperationBillValidator,
    [`PUT_${partnerInvoiceOperationBills.PUT_PARTNERINVOICEOPERATIONBILL}`]: putPartnerInvoiceOperationBillValidator,
    [`PATCH_${partnerInvoiceOperationBills.PATCH_PARTNERINVOICEOPERATIONBILL}`]:
        patchPartnerInvoiceOperationBillValidator,
    [`POST_${purchaseOrderItems.POST_PURCHASEORDERITEM}`]: postPurchaseOrderItemValidator,
    [`PUT_${purchaseOrderItems.PUT_PURCHASEORDERITEM}`]: putPurchaseOrderItemValidator,
    [`PATCH_${purchaseOrderItems.PATCH_PURCHASEORDERITEM}`]: patchPurchaseOrderItemValidator
    //import-path-configuration
};
