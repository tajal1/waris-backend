import { quotations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/quotation/QuotationsController');

quotationsRouter.get(quotations.GET_QUOTATION, controller.getQuotation);
quotationsRouter.put(quotations.PUT_QUOTATION, controller.updateQuotation);
quotationsRouter.post(quotations.POST_QUOTATION, controller.createQuotation);
quotationsRouter.patch(quotations.PATCH_QUOTATION, controller.patchQuotation);
quotationsRouter.delete(quotations.DELETE_QUOTATION, controller.deleteQuotation);
quotationsRouter.get(quotations.GET_QUOTATIONS, controller.getQuotations);

export default quotationsRouter;
