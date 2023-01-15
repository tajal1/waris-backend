import { temporaryPartners } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const temporaryPartnersValidationRouter: IRouter = NodeServer.server().router();

import { postTemporaryPartnerValidator } from '../schemas/postTemporaryPartner';
import { putTemporaryPartnerValidator } from '../schemas/putTemporaryPartner';
import { patchTemporaryPartnerValidator } from '../schemas/patchTemporaryPartner';

temporaryPartnersValidationRouter.post(temporaryPartners.POST_TEMPORARYPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postTemporaryPartnerValidator)
);
temporaryPartnersValidationRouter.put(temporaryPartners.PUT_TEMPORARYPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putTemporaryPartnerValidator)
);
temporaryPartnersValidationRouter.patch(temporaryPartners.PATCH_TEMPORARYPARTNER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchTemporaryPartnerValidator)
);

export default temporaryPartnersValidationRouter;
