import { partnerContractIntentions } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerContractIntentionsValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerContractIntentionValidator } from '../schemas/postPartnerContractIntention';
import { putPartnerContractIntentionValidator } from '../schemas/putPartnerContractIntention';
import { patchPartnerContractIntentionValidator } from '../schemas/patchPartnerContractIntention';

partnerContractIntentionsValidationRouter.post(
    partnerContractIntentions.POST_PARTNERCONTRACTINTENTION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerContractIntentionValidator)
);
partnerContractIntentionsValidationRouter.put(
    partnerContractIntentions.PUT_PARTNERCONTRACTINTENTION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerContractIntentionValidator)
);
partnerContractIntentionsValidationRouter.patch(
    partnerContractIntentions.PATCH_PARTNERCONTRACTINTENTION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerContractIntentionValidator)
);

export default partnerContractIntentionsValidationRouter;
