import { partnerInvoices } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoicesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerInvoice/PartnerInvoicesController');

partnerInvoicesRouter.get(partnerInvoices.GET_PARTNERINVOICE, controller.getPartnerInvoice);
partnerInvoicesRouter.put(partnerInvoices.PUT_PARTNERINVOICE, controller.updatePartnerInvoice);
partnerInvoicesRouter.post(partnerInvoices.POST_PARTNERINVOICE, controller.createPartnerInvoice);
partnerInvoicesRouter.patch(partnerInvoices.PATCH_PARTNERINVOICE, controller.patchPartnerInvoice);
partnerInvoicesRouter.delete(partnerInvoices.DELETE_PARTNERINVOICE, controller.deletePartnerInvoice);
partnerInvoicesRouter.get(partnerInvoices.GET_PARTNERINVOICES, controller.getPartnerInvoices);

export default partnerInvoicesRouter;
