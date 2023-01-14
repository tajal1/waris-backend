import { agentAccountProfileSharings } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfileSharingsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountProfileSharing/AgentAccountProfileSharingsController');

agentAccountProfileSharingsRouter.get(
    agentAccountProfileSharings.GET_AGENTACCOUNTPROFILESHARING,
    controller.getAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.put(
    agentAccountProfileSharings.PUT_AGENTACCOUNTPROFILESHARING,
    controller.updateAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.post(
    agentAccountProfileSharings.POST_AGENTACCOUNTPROFILESHARING,
    controller.createAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.patch(
    agentAccountProfileSharings.PATCH_AGENTACCOUNTPROFILESHARING,
    controller.patchAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.delete(
    agentAccountProfileSharings.DELETE_AGENTACCOUNTPROFILESHARING,
    controller.deleteAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.get(
    agentAccountProfileSharings.GET_AGENTACCOUNTPROFILESHARINGS,
    controller.getAgentAccountProfileSharings
);

export default agentAccountProfileSharingsRouter;
