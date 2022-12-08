import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import quotationsRouter from './api/quotations/quotations';
import quotationItemsRouter from './api/quotation-items/quotation-items';
import saleBillsRouter from './api/sale-bills/sale-bills';
import saleMonthsRouter from './api/sale-months/sale-months';
import purchaseOrdersRouter from './api/purchase-orders/purchase-orders';
import operationBillsRouter from './api/operation-bills/operation-bills';
import operationBillItemsRouter from './api/operation-bill-items/operation-bill-items';
import partnerInvoicesRouter from './api/partner-invoices/partner-invoices';
import partnerInvoiceOperationBillsRouter from './api/partner-invoice-operation-bills/partner-invoice-operation-bills';
import purchaseOrderItemsRouter from './api/purchase-order-items/purchase-order-items';
// add new route

nodeServer.use(quotationsRouter);
nodeServer.use(quotationItemsRouter);
nodeServer.use(saleBillsRouter);
nodeServer.use(saleMonthsRouter);
nodeServer.use(purchaseOrdersRouter);
nodeServer.use(operationBillsRouter);
nodeServer.use(operationBillItemsRouter);
nodeServer.use(partnerInvoicesRouter);
nodeServer.use(partnerInvoiceOperationBillsRouter);
nodeServer.use(purchaseOrderItemsRouter);
// use new route
