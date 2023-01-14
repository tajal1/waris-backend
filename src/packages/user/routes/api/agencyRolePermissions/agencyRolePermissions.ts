import { agencyRolePermissions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyRolePermissionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyRolePermission/AgencyRolePermissionsController');

agencyRolePermissionsRouter.get(agencyRolePermissions.GET_AGENCYROLEPERMISSION, controller.getAgencyRolePermission);
agencyRolePermissionsRouter.put(agencyRolePermissions.PUT_AGENCYROLEPERMISSION, controller.updateAgencyRolePermission);
agencyRolePermissionsRouter.post(
    agencyRolePermissions.POST_AGENCYROLEPERMISSION,
    controller.createAgencyRolePermission
);
agencyRolePermissionsRouter.patch(
    agencyRolePermissions.PATCH_AGENCYROLEPERMISSION,
    controller.patchAgencyRolePermission
);
agencyRolePermissionsRouter.delete(
    agencyRolePermissions.DELETE_AGENCYROLEPERMISSION,
    controller.deleteAgencyRolePermission
);
agencyRolePermissionsRouter.get(agencyRolePermissions.GET_AGENCYROLEPERMISSIONS, controller.getAgencyRolePermissions);

export default agencyRolePermissionsRouter;
