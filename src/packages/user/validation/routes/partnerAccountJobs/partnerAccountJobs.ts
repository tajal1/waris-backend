import { partnerAccountJobs } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountJobsValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountJobValidator } from '../../schemas/partnerAccountJob/postPartnerAccountJob';
import { putPartnerAccountJobValidator } from '../../schemas/partnerAccountJob/putPartnerAccountJob';
import { patchPartnerAccountJobValidator } from '../../schemas/partnerAccountJob/patchPartnerAccountJob';

partnerAccountJobsValidationRouter.post(partnerAccountJobs.POST_PARTNERACCOUNTJOB, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPartnerAccountJobValidator)
);
partnerAccountJobsValidationRouter.put(partnerAccountJobs.PUT_PARTNERACCOUNTJOB, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPartnerAccountJobValidator)
);
partnerAccountJobsValidationRouter.patch(partnerAccountJobs.PATCH_PARTNERACCOUNTJOB, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPartnerAccountJobValidator)
);

export default partnerAccountJobsValidationRouter;
