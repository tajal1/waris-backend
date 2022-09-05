import { partnerAccountExperiences } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountExperiencesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountExperience/PartnerAccountExperiencesController');
partnerAccountExperiencesRouter.post(
    partnerAccountExperiences.POST_PARTNERACCOUNTEXPERIENCE,
    controller.createPartnerAccountExperience
);
partnerAccountExperiencesRouter.put(
    partnerAccountExperiences.PUT_PARTNERACCOUNTEXPERIENCE,
    controller.updatePartnerAccountExperience
);
partnerAccountExperiencesRouter.patch(
    partnerAccountExperiences.PATCH_PARTNERACCOUNTEXPERIENCE,
    controller.patchPartnerAccountExperience
);
partnerAccountExperiencesRouter.get(
    partnerAccountExperiences.GET_PARTNERACCOUNTEXPERIENCES,
    controller.getPartnerAccountExperiences
);
partnerAccountExperiencesRouter.get(
    partnerAccountExperiences.GET_PARTNERACCOUNTEXPERIENCE,
    controller.getPartnerAccountExperience
);
partnerAccountExperiencesRouter.delete(
    partnerAccountExperiences.DELETE_PARTNERACCOUNTEXPERIENCE,
    controller.deletePartnerAccountExperience
);

export default partnerAccountExperiencesRouter;
