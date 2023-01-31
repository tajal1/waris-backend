import { agentAccountRoles } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/AgentAccountRolesController');

agentAccountRolesRouter.get(agentAccountRoles.GET_AGENTACCOUNTROLE, controller.getAgentAccountRole);
agentAccountRolesRouter.put(agentAccountRoles.PUT_AGENTACCOUNTROLE, controller.updateAgentAccountRole);
agentAccountRolesRouter.post(agentAccountRoles.POST_AGENTACCOUNTROLE, controller.createAgentAccountRole);
agentAccountRolesRouter.patch(agentAccountRoles.PATCH_AGENTACCOUNTROLE, controller.patchAgentAccountRole);
agentAccountRolesRouter.delete(agentAccountRoles.DELETE_AGENTACCOUNTROLE, controller.deleteAgentAccountRole);
agentAccountRolesRouter.get(agentAccountRoles.GET_AGENTACCOUNTROLES, controller.getAgentAccountRoles);

export default agentAccountRolesRouter;
