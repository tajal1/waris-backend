import { agencyProfessionalSkills } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyProfessionalSkillsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyProfessionalSkill/AgencyProfessionalSkillsController');
agencyProfessionalSkillsRouter.post(
    agencyProfessionalSkills.POST_AGENCYPROFESSIONALSKILL,
    controller.createAgencyProfessionalSkill
);
agencyProfessionalSkillsRouter.put(
    agencyProfessionalSkills.PUT_AGENCYPROFESSIONALSKILL,
    controller.updateAgencyProfessionalSkill
);
agencyProfessionalSkillsRouter.patch(
    agencyProfessionalSkills.PATCH_AGENCYPROFESSIONALSKILL,
    controller.patchAgencyProfessionalSkill
);
agencyProfessionalSkillsRouter.get(
    agencyProfessionalSkills.GET_AGENCYPROFESSIONALSKILLS,
    controller.getAgencyProfessionalSkills
);
agencyProfessionalSkillsRouter.get(
    agencyProfessionalSkills.GET_AGENCYPROFESSIONALSKILL,
    controller.getAgencyProfessionalSkill
);
agencyProfessionalSkillsRouter.delete(
    agencyProfessionalSkills.DELETE_AGENCYPROFESSIONALSKILL,
    controller.deleteAgencyProfessionalSkill
);

export default agencyProfessionalSkillsRouter;
