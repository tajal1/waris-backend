import { rolePermissions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const rolePermissionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/rolePermission/RolePermissionsController');

rolePermissionsRouter.get(rolePermissions.GET_ROLEPERMISSION, controller.getRolePermission);
rolePermissionsRouter.put(rolePermissions.PUT_ROLEPERMISSION, controller.updateRolePermission);
rolePermissionsRouter.post(rolePermissions.POST_ROLEPERMISSION, controller.createRolePermission);
rolePermissionsRouter.patch(rolePermissions.PATCH_ROLEPERMISSION, controller.patchRolePermission);
rolePermissionsRouter.delete(rolePermissions.DELETE_ROLEPERMISSION, controller.deleteRolePermission);
rolePermissionsRouter.get(rolePermissions.GET_ROLEPERMISSIONS, controller.getRolePermissions);

export default rolePermissionsRouter;
