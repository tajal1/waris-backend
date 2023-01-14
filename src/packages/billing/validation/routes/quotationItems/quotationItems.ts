import { quotationItems } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const quotationItemsValidationRouter: IRouter = NodeServer.server().router();

import { postQuotationItemValidator } from '../../schemas/quotationItem/postQuotationItem';
import { putQuotationItemValidator } from '../../schemas/quotationItem/putQuotationItem';
import { patchQuotationItemValidator } from '../../schemas/quotationItem/patchQuotationItem';

quotationItemsValidationRouter.post(quotationItems.POST_QUOTATIONITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postQuotationItemValidator)
);
quotationItemsValidationRouter.put(quotationItems.PUT_QUOTATIONITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putQuotationItemValidator)
);
quotationItemsValidationRouter.patch(quotationItems.PATCH_QUOTATIONITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchQuotationItemValidator)
);

export default quotationItemsValidationRouter;
