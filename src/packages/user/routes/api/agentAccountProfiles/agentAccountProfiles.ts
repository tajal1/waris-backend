import { agentAccountProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfilesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountProfile/AgentAccountProfilesController');

agentAccountProfilesRouter.get(agentAccountProfiles.GET_AGENTACCOUNTPROFILE, controller.getAgentAccountProfile);
agentAccountProfilesRouter.put(agentAccountProfiles.PUT_AGENTACCOUNTPROFILE, controller.updateAgentAccountProfile);
agentAccountProfilesRouter.post(agentAccountProfiles.POST_AGENTACCOUNTPROFILE, controller.createAgentAccountProfile);
agentAccountProfilesRouter.patch(agentAccountProfiles.PATCH_AGENTACCOUNTPROFILE, controller.patchAgentAccountProfile);
agentAccountProfilesRouter.delete(
    agentAccountProfiles.DELETE_AGENTACCOUNTPROFILE,
    controller.deleteAgentAccountProfile
);
agentAccountProfilesRouter.get(agentAccountProfiles.GET_AGENTACCOUNTPROFILES, controller.getAgentAccountProfiles);

export default agentAccountProfilesRouter;
