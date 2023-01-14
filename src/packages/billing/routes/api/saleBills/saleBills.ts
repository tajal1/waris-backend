import { saleBills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const saleBillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/saleBill/SaleBillsController');

saleBillsRouter.get(saleBills.GET_SALEBILL, controller.getSaleBill);
saleBillsRouter.put(saleBills.PUT_SALEBILL, controller.updateSaleBill);
saleBillsRouter.post(saleBills.POST_SALEBILL, controller.createSaleBill);
saleBillsRouter.patch(saleBills.PATCH_SALEBILL, controller.patchSaleBill);
saleBillsRouter.delete(saleBills.DELETE_SALEBILL, controller.deleteSaleBill);
saleBillsRouter.get(saleBills.GET_SALEBILLS, controller.getSaleBills);

export default saleBillsRouter;
