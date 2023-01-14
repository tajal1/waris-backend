import { partnerAccountExperiences } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountExperiencesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountExperience/PartnerAccountExperiencesController');

partnerAccountExperiencesRouter.get(
    partnerAccountExperiences.GET_PARTNERACCOUNTEXPERIENCE,
    controller.getPartnerAccountExperience
);
partnerAccountExperiencesRouter.put(
    partnerAccountExperiences.PUT_PARTNERACCOUNTEXPERIENCE,
    controller.updatePartnerAccountExperience
);
partnerAccountExperiencesRouter.post(
    partnerAccountExperiences.POST_PARTNERACCOUNTEXPERIENCE,
    controller.createPartnerAccountExperience
);
partnerAccountExperiencesRouter.patch(
    partnerAccountExperiences.PATCH_PARTNERACCOUNTEXPERIENCE,
    controller.patchPartnerAccountExperience
);
partnerAccountExperiencesRouter.delete(
    partnerAccountExperiences.DELETE_PARTNERACCOUNTEXPERIENCE,
    controller.deletePartnerAccountExperience
);
partnerAccountExperiencesRouter.get(
    partnerAccountExperiences.GET_PARTNERACCOUNTEXPERIENCES,
    controller.getPartnerAccountExperiences
);

export default partnerAccountExperiencesRouter;
