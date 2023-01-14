import { agentAccountAgencyRolePermissions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyRolePermissionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountAgencyRolePermission/AgentAccountAgencyRolePermissionsController');

agentAccountAgencyRolePermissionsRouter.get(
    agentAccountAgencyRolePermissions.GET_AGENTACCOUNTAGENCYROLEPERMISSION,
    controller.getAgentAccountAgencyRolePermission
);
agentAccountAgencyRolePermissionsRouter.put(
    agentAccountAgencyRolePermissions.PUT_AGENTACCOUNTAGENCYROLEPERMISSION,
    controller.updateAgentAccountAgencyRolePermission
);
agentAccountAgencyRolePermissionsRouter.post(
    agentAccountAgencyRolePermissions.POST_AGENTACCOUNTAGENCYROLEPERMISSION,
    controller.createAgentAccountAgencyRolePermission
);
agentAccountAgencyRolePermissionsRouter.patch(
    agentAccountAgencyRolePermissions.PATCH_AGENTACCOUNTAGENCYROLEPERMISSION,
    controller.patchAgentAccountAgencyRolePermission
);
agentAccountAgencyRolePermissionsRouter.delete(
    agentAccountAgencyRolePermissions.DELETE_AGENTACCOUNTAGENCYROLEPERMISSION,
    controller.deleteAgentAccountAgencyRolePermission
);
agentAccountAgencyRolePermissionsRouter.get(
    agentAccountAgencyRolePermissions.GET_AGENTACCOUNTAGENCYROLEPERMISSIONS,
    controller.getAgentAccountAgencyRolePermissions
);

export default agentAccountAgencyRolePermissionsRouter;
