import { quotationItems } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationItemsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/quotationItem/QuotationItemsController');
quotationItemsRouter.post(quotationItems.POST_QUOTATIONITEM, controller.createQuotationItem);
quotationItemsRouter.put(quotationItems.PUT_QUOTATIONITEM, controller.updateQuotationItem);
quotationItemsRouter.patch(quotationItems.PATCH_QUOTATIONITEM, controller.patchQuotationItem);
quotationItemsRouter.get(quotationItems.GET_QUOTATIONITEMS, controller.getQuotationItems);
quotationItemsRouter.get(quotationItems.GET_QUOTATIONITEM, controller.getQuotationItem);
quotationItemsRouter.delete(quotationItems.DELETE_QUOTATIONITEM, controller.deleteQuotationItem);

export default quotationItemsRouter;
