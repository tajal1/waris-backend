import { partnerInvoices } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoicesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerInvoice/PartnerInvoicesController');
partnerInvoicesRouter.post(partnerInvoices.POST_PARTNERINVOICE, controller.createPartnerInvoice);
partnerInvoicesRouter.put(partnerInvoices.PUT_PARTNERINVOICE, controller.updatePartnerInvoice);
partnerInvoicesRouter.patch(partnerInvoices.PATCH_PARTNERINVOICE, controller.patchPartnerInvoice);
partnerInvoicesRouter.get(partnerInvoices.GET_PARTNERINVOICES, controller.getPartnerInvoices);
partnerInvoicesRouter.get(partnerInvoices.GET_PARTNERINVOICE, controller.getPartnerInvoice);
partnerInvoicesRouter.delete(partnerInvoices.DELETE_PARTNERINVOICE, controller.deletePartnerInvoice);

export default partnerInvoicesRouter;
