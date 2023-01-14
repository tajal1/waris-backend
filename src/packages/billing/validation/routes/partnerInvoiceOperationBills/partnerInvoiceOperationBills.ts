import { partnerInvoiceOperationBills } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoiceOperationBillsValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerInvoiceOperationBillValidator } from '../../schemas/partnerInvoiceOperationBill/postPartnerInvoiceOperationBill';
import { putPartnerInvoiceOperationBillValidator } from '../../schemas/partnerInvoiceOperationBill/putPartnerInvoiceOperationBill';
import { patchPartnerInvoiceOperationBillValidator } from '../../schemas/partnerInvoiceOperationBill/patchPartnerInvoiceOperationBill';

partnerInvoiceOperationBillsValidationRouter.post(
    partnerInvoiceOperationBills.POST_PARTNERINVOICEOPERATIONBILL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerInvoiceOperationBillValidator)
);
partnerInvoiceOperationBillsValidationRouter.put(
    partnerInvoiceOperationBills.PUT_PARTNERINVOICEOPERATIONBILL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerInvoiceOperationBillValidator)
);
partnerInvoiceOperationBillsValidationRouter.patch(
    partnerInvoiceOperationBills.PATCH_PARTNERINVOICEOPERATIONBILL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerInvoiceOperationBillValidator)
);

export default partnerInvoiceOperationBillsValidationRouter;
