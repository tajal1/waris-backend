import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import quotationsRouter from './api/quotations/quotations';
import quotationsValidationRouter from '../validation/routes/quotations/quotations';
import quotationItemsRouter from './api/quotationItems/quotationItems';
import quotationItemsValidationRouter from '../validation/routes/quotationItems/quotationItems';
import saleBillsRouter from './api/saleBills/saleBills';
import saleBillsValidationRouter from '../validation/routes/saleBills/saleBills';
import saleBillMonthsRouter from './api/saleBillMonths/saleBillMonths';
import saleBillMonthsValidationRouter from '../validation/routes/saleBillMonths/saleBillMonths';
import purchaseOrdersRouter from './api/purchaseOrders/purchaseOrders';
import purchaseOrdersValidationRouter from '../validation/routes/purchaseOrders/purchaseOrders';
import purchaseOrderItemsRouter from './api/purchaseOrderItems/purchaseOrderItems';
import purchaseOrderItemsValidationRouter from '../validation/routes/purchaseOrderItems/purchaseOrderItems';
import operationBillsRouter from './api/operationBills/operationBills';
import operationBillsValidationRouter from '../validation/routes/operationBills/operationBills';
import operationBillItemsRouter from './api/operationBillItems/operationBillItems';
import operationBillItemsValidationRouter from '../validation/routes/operationBillItems/operationBillItems';
import partnerInvoicesRouter from './api/partnerInvoices/partnerInvoices';
import partnerInvoicesValidationRouter from '../validation/routes/partnerInvoices/partnerInvoices';
import partnerInvoiceOperationBillsRouter from './api/partnerInvoiceOperationBills/partnerInvoiceOperationBills';
import partnerInvoiceOperationBillsValidationRouter from '../validation/routes/partnerInvoiceOperationBills/partnerInvoiceOperationBills';
// add new route

nodeServer.use(quotationsValidationRouter);
nodeServer.use(quotationsRouter);
nodeServer.use(quotationItemsValidationRouter);
nodeServer.use(quotationItemsRouter);
nodeServer.use(saleBillsValidationRouter);
nodeServer.use(saleBillsRouter);
nodeServer.use(saleBillMonthsValidationRouter);
nodeServer.use(saleBillMonthsRouter);
nodeServer.use(purchaseOrdersValidationRouter);
nodeServer.use(purchaseOrdersRouter);
nodeServer.use(purchaseOrderItemsValidationRouter);
nodeServer.use(purchaseOrderItemsRouter);
nodeServer.use(operationBillsValidationRouter);
nodeServer.use(operationBillsRouter);
nodeServer.use(operationBillItemsValidationRouter);
nodeServer.use(operationBillItemsRouter);
nodeServer.use(partnerInvoicesValidationRouter);
nodeServer.use(partnerInvoicesRouter);
nodeServer.use(partnerInvoiceOperationBillsValidationRouter);
nodeServer.use(partnerInvoiceOperationBillsRouter);
// use new route
