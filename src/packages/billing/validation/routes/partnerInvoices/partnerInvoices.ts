import { partnerInvoices } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerInvoicesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerInvoiceValidator } from '../../schemas/partnerInvoice/postPartnerInvoice';
import { putPartnerInvoiceValidator } from '../../schemas/partnerInvoice/putPartnerInvoice';
import { patchPartnerInvoiceValidator } from '../../schemas/partnerInvoice/patchPartnerInvoice';

partnerInvoicesValidationRouter.post(partnerInvoices.POST_PARTNERINVOICE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPartnerInvoiceValidator)
);
partnerInvoicesValidationRouter.put(partnerInvoices.PUT_PARTNERINVOICE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPartnerInvoiceValidator)
);
partnerInvoicesValidationRouter.patch(partnerInvoices.PATCH_PARTNERINVOICE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPartnerInvoiceValidator)
);

export default partnerInvoicesValidationRouter;
