import { saleBills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const saleBillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/saleBill/SaleBillsController');
saleBillsRouter.post(saleBills.POST_SALEBILL, controller.createSaleBill);
saleBillsRouter.put(saleBills.PUT_SALEBILL, controller.updateSaleBill);
saleBillsRouter.patch(saleBills.PATCH_SALEBILL, controller.patchSaleBill);
saleBillsRouter.get(saleBills.GET_SALEBILLS, controller.getSaleBills);
saleBillsRouter.get(saleBills.GET_SALEBILL, controller.getSaleBill);
saleBillsRouter.delete(saleBills.DELETE_SALEBILL, controller.deleteSaleBill);

export default saleBillsRouter;
