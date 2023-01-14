import { quotationItems } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationItemsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/quotationItem/QuotationItemsController');

quotationItemsRouter.get(quotationItems.GET_QUOTATIONITEM, controller.getQuotationItem);
quotationItemsRouter.put(quotationItems.PUT_QUOTATIONITEM, controller.updateQuotationItem);
quotationItemsRouter.post(quotationItems.POST_QUOTATIONITEM, controller.createQuotationItem);
quotationItemsRouter.patch(quotationItems.PATCH_QUOTATIONITEM, controller.patchQuotationItem);
quotationItemsRouter.delete(quotationItems.DELETE_QUOTATIONITEM, controller.deleteQuotationItem);
quotationItemsRouter.get(quotationItems.GET_QUOTATIONITEMS, controller.getQuotationItems);

export default quotationItemsRouter;
