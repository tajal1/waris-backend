import { operationBills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const operationBillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/operationBill/OperationBillsController');
operationBillsRouter.post(operationBills.POST_OPERATIONBILL, controller.createOperationBill);
operationBillsRouter.put(operationBills.PUT_OPERATIONBILL, controller.updateOperationBill);
operationBillsRouter.patch(operationBills.PATCH_OPERATIONBILL, controller.patchOperationBill);
operationBillsRouter.get(operationBills.GET_OPERATIONBILLS, controller.getOperationBills);
operationBillsRouter.get(operationBills.GET_OPERATIONBILL, controller.getOperationBill);
operationBillsRouter.delete(operationBills.DELETE_OPERATIONBILL, controller.deleteOperationBill);

export default operationBillsRouter;
