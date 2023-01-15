import { partnerAccountAgencies } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgenciesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountAgencyValidator } from '../schemas/postPartnerAccountAgency';
import { putPartnerAccountAgencyValidator } from '../schemas/putPartnerAccountAgency';
import { patchPartnerAccountAgencyValidator } from '../schemas/patchPartnerAccountAgency';

partnerAccountAgenciesValidationRouter.post(
    partnerAccountAgencies.POST_PARTNERACCOUNTAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerAccountAgencyValidator)
);
partnerAccountAgenciesValidationRouter.put(
    partnerAccountAgencies.PUT_PARTNERACCOUNTAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerAccountAgencyValidator)
);
partnerAccountAgenciesValidationRouter.patch(
    partnerAccountAgencies.PATCH_PARTNERACCOUNTAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountAgencyValidator)
);

export default partnerAccountAgenciesValidationRouter;
