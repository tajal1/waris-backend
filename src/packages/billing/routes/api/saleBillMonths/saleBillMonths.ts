import { saleBillMonths } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const saleBillMonthsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/saleBillMonth/SaleBillMonthsController');

saleBillMonthsRouter.get(saleBillMonths.GET_SALEBILLMONTH, controller.getSaleBillMonth);
saleBillMonthsRouter.put(saleBillMonths.PUT_SALEBILLMONTH, controller.updateSaleBillMonth);
saleBillMonthsRouter.post(saleBillMonths.POST_SALEBILLMONTH, controller.createSaleBillMonth);
saleBillMonthsRouter.patch(saleBillMonths.PATCH_SALEBILLMONTH, controller.patchSaleBillMonth);
saleBillMonthsRouter.delete(saleBillMonths.DELETE_SALEBILLMONTH, controller.deleteSaleBillMonth);
saleBillMonthsRouter.get(saleBillMonths.GET_SALEBILLMONTHS, controller.getSaleBillMonths);

export default saleBillMonthsRouter;
