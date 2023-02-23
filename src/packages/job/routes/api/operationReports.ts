import { operationReports } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const operationReportsRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/OperationReportsController');

operationReportsRouter.get(operationReports.GET_OPERATIONREPORT, controller.getOperationReport);
operationReportsRouter.put(operationReports.PUT_OPERATIONREPORT, controller.updateOperationReport);
operationReportsRouter.post(operationReports.POST_OPERATIONREPORT, controller.createOperationReport);
operationReportsRouter.patch(operationReports.PATCH_OPERATIONREPORT, controller.patchOperationReport);
operationReportsRouter.delete(operationReports.DELETE_OPERATIONREPORT, controller.deleteOperationReport);
operationReportsRouter.get(operationReports.GET_OPERATIONREPORTS, controller.getOperationReports);

export default operationReportsRouter;
