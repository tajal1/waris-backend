import { saleMonths } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const saleMonthsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/saleMonth/SaleMonthsController');
saleMonthsRouter.post(saleMonths.POST_SALEMONTH, controller.createSaleMonth);
saleMonthsRouter.put(saleMonths.PUT_SALEMONTH, controller.updateSaleMonth);
saleMonthsRouter.patch(saleMonths.PATCH_SALEMONTH, controller.patchSaleMonth);
saleMonthsRouter.get(saleMonths.GET_SALEMONTHS, controller.getSaleMonths);
saleMonthsRouter.get(saleMonths.GET_SALEMONTH, controller.getSaleMonth);
saleMonthsRouter.delete(saleMonths.DELETE_SALEMONTH, controller.deleteSaleMonth);

export default saleMonthsRouter;
