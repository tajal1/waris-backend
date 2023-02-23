import { quotationPartners } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationPartnersRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/QuotationPartnersController');

quotationPartnersRouter.get(quotationPartners.GET_QUOTATIONPARTNER, controller.getQuotationPartner);
quotationPartnersRouter.put(quotationPartners.PUT_QUOTATIONPARTNER, controller.updateQuotationPartner);
quotationPartnersRouter.post(quotationPartners.POST_QUOTATIONPARTNER, controller.createQuotationPartner);
quotationPartnersRouter.patch(quotationPartners.PATCH_QUOTATIONPARTNER, controller.patchQuotationPartner);
quotationPartnersRouter.delete(quotationPartners.DELETE_QUOTATIONPARTNER, controller.deleteQuotationPartner);
quotationPartnersRouter.get(quotationPartners.GET_QUOTATIONPARTNERS, controller.getQuotationPartners);

export default quotationPartnersRouter;
