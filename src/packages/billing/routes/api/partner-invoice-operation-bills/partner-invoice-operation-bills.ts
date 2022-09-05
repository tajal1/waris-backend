import { partnerInvoiceOperationBills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoiceOperationBillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerInvoiceOperationBill/PartnerInvoiceOperationBillsController');
partnerInvoiceOperationBillsRouter.post(
    partnerInvoiceOperationBills.POST_PARTNERINVOICEOPERATIONBILL,
    controller.createPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.put(
    partnerInvoiceOperationBills.PUT_PARTNERINVOICEOPERATIONBILL,
    controller.updatePartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.patch(
    partnerInvoiceOperationBills.PATCH_PARTNERINVOICEOPERATIONBILL,
    controller.patchPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.get(
    partnerInvoiceOperationBills.GET_PARTNERINVOICEOPERATIONBILLS,
    controller.getPartnerInvoiceOperationBills
);
partnerInvoiceOperationBillsRouter.get(
    partnerInvoiceOperationBills.GET_PARTNERINVOICEOPERATIONBILL,
    controller.getPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.delete(
    partnerInvoiceOperationBills.DELETE_PARTNERINVOICEOPERATIONBILL,
    controller.deletePartnerInvoiceOperationBill
);

export default partnerInvoiceOperationBillsRouter;
