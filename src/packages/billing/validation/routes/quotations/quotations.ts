import { quotations } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationsValidationRouter: IRouter = NodeServer.server().router();

import { postQuotationValidator } from '../../schemas/quotation/postQuotation';
import { putQuotationValidator } from '../../schemas/quotation/putQuotation';
import { patchQuotationValidator } from '../../schemas/quotation/patchQuotation';

quotationsValidationRouter.post(quotations.POST_QUOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postQuotationValidator)
);
quotationsValidationRouter.put(quotations.PUT_QUOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putQuotationValidator)
);
quotationsValidationRouter.patch(quotations.PATCH_QUOTATION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchQuotationValidator)
);

export default quotationsValidationRouter;
