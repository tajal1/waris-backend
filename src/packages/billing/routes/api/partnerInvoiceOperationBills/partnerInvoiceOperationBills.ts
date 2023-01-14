import { partnerInvoiceOperationBills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoiceOperationBillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerInvoiceOperationBill/PartnerInvoiceOperationBillsController');

partnerInvoiceOperationBillsRouter.get(
    partnerInvoiceOperationBills.GET_PARTNERINVOICEOPERATIONBILL,
    controller.getPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.put(
    partnerInvoiceOperationBills.PUT_PARTNERINVOICEOPERATIONBILL,
    controller.updatePartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.post(
    partnerInvoiceOperationBills.POST_PARTNERINVOICEOPERATIONBILL,
    controller.createPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.patch(
    partnerInvoiceOperationBills.PATCH_PARTNERINVOICEOPERATIONBILL,
    controller.patchPartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.delete(
    partnerInvoiceOperationBills.DELETE_PARTNERINVOICEOPERATIONBILL,
    controller.deletePartnerInvoiceOperationBill
);
partnerInvoiceOperationBillsRouter.get(
    partnerInvoiceOperationBills.GET_PARTNERINVOICEOPERATIONBILLS,
    controller.getPartnerInvoiceOperationBills
);

export default partnerInvoiceOperationBillsRouter;
