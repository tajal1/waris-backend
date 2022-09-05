import { permissionGroups } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/PermissionGroup/PermissionGroupsController');
permissionGroupsRouter.post(permissionGroups.POST_PERMISSIONGROUP, controller.createPermissionGroup);
permissionGroupsRouter.put(permissionGroups.PUT_PERMISSIONGROUP, controller.updatePermissionGroup);
permissionGroupsRouter.patch(permissionGroups.PATCH_PERMISSIONGROUP, controller.patchPermissionGroup);
permissionGroupsRouter.get(permissionGroups.GET_PERMISSIONGROUPS, controller.getPermissionGroups);
permissionGroupsRouter.get(permissionGroups.GET_PERMISSIONGROUP, controller.getPermissionGroup);
permissionGroupsRouter.delete(permissionGroups.DELETE_PERMISSIONGROUP, controller.deletePermissionGroup);

export default permissionGroupsRouter;
