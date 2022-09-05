import { agencySkillLevels } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencySkillLevelsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencySkillLevel/AgencySkillLevelsController');
agencySkillLevelsRouter.post(agencySkillLevels.POST_AGENCYSKILLLEVEL, controller.createAgencySkillLevel);
agencySkillLevelsRouter.put(agencySkillLevels.PUT_AGENCYSKILLLEVEL, controller.updateAgencySkillLevel);
agencySkillLevelsRouter.patch(agencySkillLevels.PATCH_AGENCYSKILLLEVEL, controller.patchAgencySkillLevel);
agencySkillLevelsRouter.get(agencySkillLevels.GET_AGENCYSKILLLEVELS, controller.getAgencySkillLevels);
agencySkillLevelsRouter.get(agencySkillLevels.GET_AGENCYSKILLLEVEL, controller.getAgencySkillLevel);
agencySkillLevelsRouter.delete(agencySkillLevels.DELETE_AGENCYSKILLLEVEL, controller.deleteAgencySkillLevel);

export default agencySkillLevelsRouter;
