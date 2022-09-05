import { rolePermissions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const rolePermissionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/rolePermission/RolePermissionsController');
rolePermissionsRouter.post(rolePermissions.POST_ROLEPERMISSION, controller.createRolePermission);
rolePermissionsRouter.put(rolePermissions.PUT_ROLEPERMISSION, controller.updateRolePermission);
rolePermissionsRouter.patch(rolePermissions.PATCH_ROLEPERMISSION, controller.patchRolePermission);
rolePermissionsRouter.get(rolePermissions.GET_ROLEPERMISSIONS, controller.getRolePermissions);
rolePermissionsRouter.get(rolePermissions.GET_ROLEPERMISSION, controller.getRolePermission);
rolePermissionsRouter.delete(rolePermissions.DELETE_ROLEPERMISSION, controller.deleteRolePermission);

export default rolePermissionsRouter;
