import { purchaseOrders } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const purchaseOrdersRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/purchaseOrder/PurchaseOrdersController');

purchaseOrdersRouter.get(purchaseOrders.GET_PURCHASEORDER, controller.getPurchaseOrder);
purchaseOrdersRouter.put(purchaseOrders.PUT_PURCHASEORDER, controller.updatePurchaseOrder);
purchaseOrdersRouter.post(purchaseOrders.POST_PURCHASEORDER, controller.createPurchaseOrder);
purchaseOrdersRouter.patch(purchaseOrders.PATCH_PURCHASEORDER, controller.patchPurchaseOrder);
purchaseOrdersRouter.delete(purchaseOrders.DELETE_PURCHASEORDER, controller.deletePurchaseOrder);
purchaseOrdersRouter.get(purchaseOrders.GET_PURCHASEORDERS, controller.getPurchaseOrders);

export default purchaseOrdersRouter;
