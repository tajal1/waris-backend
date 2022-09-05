import { permissionGroupTables } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupTablesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/permissionGroupTable/PermissionGroupTablesController');
permissionGroupTablesRouter.post(
    permissionGroupTables.POST_PERMISSIONGROUPTABLE,
    controller.createPermissionGroupTable
);
permissionGroupTablesRouter.put(permissionGroupTables.PUT_PERMISSIONGROUPTABLE, controller.updatePermissionGroupTable);
permissionGroupTablesRouter.patch(
    permissionGroupTables.PATCH_PERMISSIONGROUPTABLE,
    controller.patchPermissionGroupTable
);
permissionGroupTablesRouter.get(permissionGroupTables.GET_PERMISSIONGROUPTABLES, controller.getPermissionGroupTables);
permissionGroupTablesRouter.get(permissionGroupTables.GET_PERMISSIONGROUPTABLE, controller.getPermissionGroupTable);
permissionGroupTablesRouter.delete(
    permissionGroupTables.DELETE_PERMISSIONGROUPTABLE,
    controller.deletePermissionGroupTable
);

export default permissionGroupTablesRouter;
