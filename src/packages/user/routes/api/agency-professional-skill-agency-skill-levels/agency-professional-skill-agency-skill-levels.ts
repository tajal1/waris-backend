import { agencyProfessionalSkillAgencySkillLevels } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyProfessionalSkillAgencySkillLevelsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyProfessionalSkillAgencySkillLevel/AgencyProfessionalSkillAgencySkillLevelsController');
agencyProfessionalSkillAgencySkillLevelsRouter.post(
    agencyProfessionalSkillAgencySkillLevels.POST_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL,
    controller.createAgencyProfessionalSkillAgencySkillLevel
);
agencyProfessionalSkillAgencySkillLevelsRouter.put(
    agencyProfessionalSkillAgencySkillLevels.PUT_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL,
    controller.updateAgencyProfessionalSkillAgencySkillLevel
);
agencyProfessionalSkillAgencySkillLevelsRouter.patch(
    agencyProfessionalSkillAgencySkillLevels.PATCH_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL,
    controller.patchAgencyProfessionalSkillAgencySkillLevel
);
agencyProfessionalSkillAgencySkillLevelsRouter.get(
    agencyProfessionalSkillAgencySkillLevels.GET_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVELS,
    controller.getAgencyProfessionalSkillAgencySkillLevels
);
agencyProfessionalSkillAgencySkillLevelsRouter.get(
    agencyProfessionalSkillAgencySkillLevels.GET_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL,
    controller.getAgencyProfessionalSkillAgencySkillLevel
);
agencyProfessionalSkillAgencySkillLevelsRouter.delete(
    agencyProfessionalSkillAgencySkillLevels.DELETE_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL,
    controller.deleteAgencyProfessionalSkillAgencySkillLevel
);

export default agencyProfessionalSkillAgencySkillLevelsRouter;
