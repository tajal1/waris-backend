import { partnerAccountResumes } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountResumeValidator } from '../../schemas/partnerAccountResume/postPartnerAccountResume';
import { putPartnerAccountResumeValidator } from '../../schemas/partnerAccountResume/putPartnerAccountResume';
import { patchPartnerAccountResumeValidator } from '../../schemas/partnerAccountResume/patchPartnerAccountResume';

partnerAccountResumesValidationRouter.post(
    partnerAccountResumes.POST_PARTNERACCOUNTRESUME,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerAccountResumeValidator)
);
partnerAccountResumesValidationRouter.put(
    partnerAccountResumes.PUT_PARTNERACCOUNTRESUME,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerAccountResumeValidator)
);
partnerAccountResumesValidationRouter.patch(
    partnerAccountResumes.PATCH_PARTNERACCOUNTRESUME,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountResumeValidator)
);

export default partnerAccountResumesValidationRouter;
