import { purchaseOrderItems } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const purchaseOrderItemsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/purchaseOrderItem/PurchaseOrderItemsController');

purchaseOrderItemsRouter.get(purchaseOrderItems.GET_PURCHASEORDERITEM, controller.getPurchaseOrderItem);
purchaseOrderItemsRouter.put(purchaseOrderItems.PUT_PURCHASEORDERITEM, controller.updatePurchaseOrderItem);
purchaseOrderItemsRouter.post(purchaseOrderItems.POST_PURCHASEORDERITEM, controller.createPurchaseOrderItem);
purchaseOrderItemsRouter.patch(purchaseOrderItems.PATCH_PURCHASEORDERITEM, controller.patchPurchaseOrderItem);
purchaseOrderItemsRouter.delete(purchaseOrderItems.DELETE_PURCHASEORDERITEM, controller.deletePurchaseOrderItem);
purchaseOrderItemsRouter.get(purchaseOrderItems.GET_PURCHASEORDERITEMS, controller.getPurchaseOrderItems);

export default purchaseOrderItemsRouter;
