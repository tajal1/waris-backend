import { partners } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnersValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerValidator } from '../../schemas/partner/postPartner';
import { putPartnerValidator } from '../../schemas/partner/putPartner';
import { patchPartnerValidator } from '../../schemas/partner/patchPartner';

partnersValidationRouter.post(partners.POST_PARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPartnerValidator)
);
partnersValidationRouter.put(partners.PUT_PARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPartnerValidator)
);
partnersValidationRouter.patch(partners.PATCH_PARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPartnerValidator)
);

export default partnersValidationRouter;
