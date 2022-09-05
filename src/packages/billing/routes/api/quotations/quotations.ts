import { quotations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/quotation/QuotationsController');
quotationsRouter.post(quotations.POST_QUOTATION, controller.createQuotation);
quotationsRouter.put(quotations.PUT_QUOTATION, controller.updateQuotation);
quotationsRouter.patch(quotations.PATCH_QUOTATION, controller.patchQuotation);
quotationsRouter.get(quotations.GET_QUOTATIONS, controller.getQuotations);
quotationsRouter.get(quotations.GET_QUOTATION, controller.getQuotation);
quotationsRouter.delete(quotations.DELETE_QUOTATION, controller.deleteQuotation);

export default quotationsRouter;
