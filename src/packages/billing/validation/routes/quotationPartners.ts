import { quotationPartners } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationPartnersValidationRouter: IRouter = NodeServer.server().router();

import { postQuotationPartnerValidator } from '../schemas/postQuotationPartner';
import { putQuotationPartnerValidator } from '../schemas/putQuotationPartner';
import { patchQuotationPartnerValidator } from '../schemas/patchQuotationPartner';

quotationPartnersValidationRouter.post(quotationPartners.POST_QUOTATIONPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postQuotationPartnerValidator)
);
quotationPartnersValidationRouter.put(quotationPartners.PUT_QUOTATIONPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putQuotationPartnerValidator)
);
quotationPartnersValidationRouter.patch(quotationPartners.PATCH_QUOTATIONPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchQuotationPartnerValidator)
);

export default quotationPartnersValidationRouter;
