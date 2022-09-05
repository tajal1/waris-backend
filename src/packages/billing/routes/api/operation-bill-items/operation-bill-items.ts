import { operationBillItems } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const operationBillItemsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/operationBillItem/OperationBillItemsController');
operationBillItemsRouter.post(operationBillItems.POST_OPERATIONBILLITEM, controller.createOperationBillItem);
operationBillItemsRouter.put(operationBillItems.PUT_OPERATIONBILLITEM, controller.updateOperationBillItem);
operationBillItemsRouter.patch(operationBillItems.PATCH_OPERATIONBILLITEM, controller.patchOperationBillItem);
operationBillItemsRouter.get(operationBillItems.GET_OPERATIONBILLITEMS, controller.getOperationBillItems);
operationBillItemsRouter.get(operationBillItems.GET_OPERATIONBILLITEM, controller.getOperationBillItem);
operationBillItemsRouter.delete(operationBillItems.DELETE_OPERATIONBILLITEM, controller.deleteOperationBillItem);

export default operationBillItemsRouter;
