import { permissionGroups } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/permissionGroup/PermissionGroupsController');

permissionGroupsRouter.get(permissionGroups.GET_PERMISSIONGROUP, controller.getPermissionGroup);
permissionGroupsRouter.put(permissionGroups.PUT_PERMISSIONGROUP, controller.updatePermissionGroup);
permissionGroupsRouter.post(permissionGroups.POST_PERMISSIONGROUP, controller.createPermissionGroup);
permissionGroupsRouter.patch(permissionGroups.PATCH_PERMISSIONGROUP, controller.patchPermissionGroup);
permissionGroupsRouter.delete(permissionGroups.DELETE_PERMISSIONGROUP, controller.deletePermissionGroup);
permissionGroupsRouter.get(permissionGroups.GET_PERMISSIONGROUPS, controller.getPermissionGroups);

export default permissionGroupsRouter;
