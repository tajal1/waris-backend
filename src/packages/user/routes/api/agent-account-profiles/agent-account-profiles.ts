import { agentAccountProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfilesRouter: IRouter = NodeServer.server().getRouter();
import { validate } from '../../../validation/validationMiddleware';

const controller = require('../../../controller/agentAccountProfile/AgentAccountProfilesController');
agentAccountProfilesRouter.post(
    agentAccountProfiles.POST_AGENTACCOUNTPROFILE,
    validate(),
    controller.createAgentAccountProfile
);
agentAccountProfilesRouter.put(
    agentAccountProfiles.PUT_AGENTACCOUNTPROFILE,
    validate(),
    controller.updateAgentAccountProfile
);
agentAccountProfilesRouter.patch(
    agentAccountProfiles.PATCH_AGENTACCOUNTPROFILE,
    validate(),
    controller.patchAgentAccountProfile
);
agentAccountProfilesRouter.get(agentAccountProfiles.GET_AGENTACCOUNTPROFILES, controller.getAgentAccountProfiles);
agentAccountProfilesRouter.get(agentAccountProfiles.GET_AGENTACCOUNTPROFILE, controller.getAgentAccountProfile);
agentAccountProfilesRouter.delete(
    agentAccountProfiles.DELETE_AGENTACCOUNTPROFILE,
    controller.deleteAgentAccountProfile
);

export default agentAccountProfilesRouter;
