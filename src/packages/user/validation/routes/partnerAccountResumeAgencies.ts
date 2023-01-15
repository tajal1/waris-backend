import { partnerAccountResumeAgencies } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumeAgenciesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountResumeAgencyValidator } from '../schemas/postPartnerAccountResumeAgency';
import { putPartnerAccountResumeAgencyValidator } from '../schemas/putPartnerAccountResumeAgency';
import { patchPartnerAccountResumeAgencyValidator } from '../schemas/patchPartnerAccountResumeAgency';

partnerAccountResumeAgenciesValidationRouter.post(
    partnerAccountResumeAgencies.POST_PARTNERACCOUNTRESUMEAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerAccountResumeAgencyValidator)
);
partnerAccountResumeAgenciesValidationRouter.put(
    partnerAccountResumeAgencies.PUT_PARTNERACCOUNTRESUMEAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerAccountResumeAgencyValidator)
);
partnerAccountResumeAgenciesValidationRouter.patch(
    partnerAccountResumeAgencies.PATCH_PARTNERACCOUNTRESUMEAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountResumeAgencyValidator)
);

export default partnerAccountResumeAgenciesValidationRouter;
