import { agentAccountProfileSharings } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfileSharingsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountProfileSharing/AgentAccountProfileSharingsController');
agentAccountProfileSharingsRouter.post(
    agentAccountProfileSharings.POST_AGENTACCOUNTPROFILESHARING,
    controller.createAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.put(
    agentAccountProfileSharings.PUT_AGENTACCOUNTPROFILESHARING,
    controller.updateAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.patch(
    agentAccountProfileSharings.PATCH_AGENTACCOUNTPROFILESHARING,
    controller.patchAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.get(
    agentAccountProfileSharings.GET_AGENTACCOUNTPROFILESHARINGS,
    controller.getAgentAccountProfileSharings
);
agentAccountProfileSharingsRouter.get(
    agentAccountProfileSharings.GET_AGENTACCOUNTPROFILESHARING,
    controller.getAgentAccountProfileSharing
);
agentAccountProfileSharingsRouter.delete(
    agentAccountProfileSharings.DELETE_AGENTACCOUNTPROFILESHARING,
    controller.deleteAgentAccountProfileSharing
);

export default agentAccountProfileSharingsRouter;
