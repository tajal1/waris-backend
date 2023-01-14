import { partnerAccountExperiences } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountExperiencesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountExperienceValidator } from '../../schemas/partnerAccountExperience/postPartnerAccountExperience';
import { putPartnerAccountExperienceValidator } from '../../schemas/partnerAccountExperience/putPartnerAccountExperience';
import { patchPartnerAccountExperienceValidator } from '../../schemas/partnerAccountExperience/patchPartnerAccountExperience';

partnerAccountExperiencesValidationRouter.post(
    partnerAccountExperiences.POST_PARTNERACCOUNTEXPERIENCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerAccountExperienceValidator)
);
partnerAccountExperiencesValidationRouter.put(
    partnerAccountExperiences.PUT_PARTNERACCOUNTEXPERIENCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerAccountExperienceValidator)
);
partnerAccountExperiencesValidationRouter.patch(
    partnerAccountExperiences.PATCH_PARTNERACCOUNTEXPERIENCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountExperienceValidator)
);

export default partnerAccountExperiencesValidationRouter;
