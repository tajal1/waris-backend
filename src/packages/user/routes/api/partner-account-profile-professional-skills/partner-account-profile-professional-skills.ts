import { partnerAccountProfileProfessionalSkills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountProfileProfessionalSkillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountProfileProfessionalSkill/PartnerAccountProfileProfessionalSkillsController');
partnerAccountProfileProfessionalSkillsRouter.post(
    partnerAccountProfileProfessionalSkills.POST_PARTNERACCOUNTPROFILEPROFESSIONALSKILL,
    controller.createPartnerAccountProfileProfessionalSkill
);
partnerAccountProfileProfessionalSkillsRouter.put(
    partnerAccountProfileProfessionalSkills.PUT_PARTNERACCOUNTPROFILEPROFESSIONALSKILL,
    controller.updatePartnerAccountProfileProfessionalSkill
);
partnerAccountProfileProfessionalSkillsRouter.patch(
    partnerAccountProfileProfessionalSkills.PATCH_PARTNERACCOUNTPROFILEPROFESSIONALSKILL,
    controller.patchPartnerAccountProfileProfessionalSkill
);
partnerAccountProfileProfessionalSkillsRouter.get(
    partnerAccountProfileProfessionalSkills.GET_PARTNERACCOUNTPROFILEPROFESSIONALSKILLS,
    controller.getPartnerAccountProfileProfessionalSkills
);
partnerAccountProfileProfessionalSkillsRouter.get(
    partnerAccountProfileProfessionalSkills.GET_PARTNERACCOUNTPROFILEPROFESSIONALSKILL,
    controller.getPartnerAccountProfileProfessionalSkill
);
partnerAccountProfileProfessionalSkillsRouter.delete(
    partnerAccountProfileProfessionalSkills.DELETE_PARTNERACCOUNTPROFILEPROFESSIONALSKILL,
    controller.deletePartnerAccountProfileProfessionalSkill
);

export default partnerAccountProfileProfessionalSkillsRouter;
