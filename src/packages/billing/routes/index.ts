import { NodeServer } from 'lib-node-server'
const nodeServer = NodeServer.server()

import quotationsRouter from './api/quotations'
import quotationsValidationRouter from '../validation/routes/quotations'
import quotationItemsRouter from './api/quotationItems'
import quotationItemsValidationRouter from '../validation/routes/quotationItems'
import saleBillsRouter from './api/saleBills'
import saleBillsValidationRouter from '../validation/routes/saleBills'
import saleBillMonthsRouter from './api/saleBillMonths'
import saleBillMonthsValidationRouter from '../validation/routes/saleBillMonths'
import purchaseOrdersRouter from './api/purchaseOrders'
import purchaseOrdersValidationRouter from '../validation/routes/purchaseOrders'
import purchaseOrderItemsRouter from './api/purchaseOrderItems'
import purchaseOrderItemsValidationRouter from '../validation/routes/purchaseOrderItems'
import operationBillsRouter from './api/operationBills'
import operationBillsValidationRouter from '../validation/routes/operationBills'
import operationBillItemsRouter from './api/operationBillItems'
import operationBillItemsValidationRouter from '../validation/routes/operationBillItems'
import partnerInvoicesRouter from './api/partnerInvoices'
import partnerInvoicesValidationRouter from '../validation/routes/partnerInvoices'
import partnerInvoiceOperationBillsRouter from './api/partnerInvoiceOperationBills'
import partnerInvoiceOperationBillsValidationRouter from '../validation/routes/partnerInvoiceOperationBills'
import quotationPartnersRouter from './api/quotationPartners'
import quotationPartnersValidationRouter from '../validation/routes/quotationPartners'
// add new route

nodeServer.use(quotationsValidationRouter)
nodeServer.use(quotationsRouter)
nodeServer.use(quotationItemsValidationRouter)
nodeServer.use(quotationItemsRouter)
nodeServer.use(saleBillsValidationRouter)
nodeServer.use(saleBillsRouter)
nodeServer.use(saleBillMonthsValidationRouter)
nodeServer.use(saleBillMonthsRouter)
nodeServer.use(purchaseOrdersValidationRouter)
nodeServer.use(purchaseOrdersRouter)
nodeServer.use(purchaseOrderItemsValidationRouter)
nodeServer.use(purchaseOrderItemsRouter)
nodeServer.use(operationBillsValidationRouter)
nodeServer.use(operationBillsRouter)
nodeServer.use(operationBillItemsValidationRouter)
nodeServer.use(operationBillItemsRouter)
nodeServer.use(partnerInvoicesValidationRouter)
nodeServer.use(partnerInvoicesRouter)
nodeServer.use(partnerInvoiceOperationBillsValidationRouter)
nodeServer.use(partnerInvoiceOperationBillsRouter)
nodeServer.use(quotationPartnersValidationRouter)
nodeServer.use(quotationPartnersRouter)
// use new route
