import { partnerAccounts } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountsValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountValidator } from '../../schemas/partnerAccount/postPartnerAccount';
import { putPartnerAccountValidator } from '../../schemas/partnerAccount/putPartnerAccount';
import { patchPartnerAccountValidator } from '../../schemas/partnerAccount/patchPartnerAccount';

partnerAccountsValidationRouter.post(partnerAccounts.POST_PARTNERACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPartnerAccountValidator)
);
partnerAccountsValidationRouter.put(partnerAccounts.PUT_PARTNERACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPartnerAccountValidator)
);
partnerAccountsValidationRouter.patch(partnerAccounts.PATCH_PARTNERACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPartnerAccountValidator)
);

export default partnerAccountsValidationRouter;
