
import { purchaseOrderItems } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const purchaseOrderItemsRouter: IRouter = NodeServer.server().router();
const controller = require("../../../controller/purchaseOrderItem/PurchaseOrderItemsController");
purchaseOrderItemsRouter.post( purchaseOrderItems.POST_PURCHASEORDERITEM, controller.createPurchaseOrderItem);
purchaseOrderItemsRouter.put( purchaseOrderItems.PUT_PURCHASEORDERITEM, controller.updatePurchaseOrderItem);
purchaseOrderItemsRouter.patch( purchaseOrderItems.PATCH_PURCHASEORDERITEM, controller.patchPurchaseOrderItem);
purchaseOrderItemsRouter.get( purchaseOrderItems.GET_PURCHASEORDERITEMS, controller.getPurchaseOrderItems);
purchaseOrderItemsRouter.get(purchaseOrderItems.GET_PURCHASEORDERITEM, controller.getPurchaseOrderItem);
purchaseOrderItemsRouter.delete( purchaseOrderItems.DELETE_PURCHASEORDERITEM, controller.deletePurchaseOrderItem);

export default purchaseOrderItemsRouter;
