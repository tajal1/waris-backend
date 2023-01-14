import { permissionGroupTables } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupTablesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/permissionGroupTable/PermissionGroupTablesController');

permissionGroupTablesRouter.get(permissionGroupTables.GET_PERMISSIONGROUPTABLE, controller.getPermissionGroupTable);
permissionGroupTablesRouter.put(permissionGroupTables.PUT_PERMISSIONGROUPTABLE, controller.updatePermissionGroupTable);
permissionGroupTablesRouter.post(
    permissionGroupTables.POST_PERMISSIONGROUPTABLE,
    controller.createPermissionGroupTable
);
permissionGroupTablesRouter.patch(
    permissionGroupTables.PATCH_PERMISSIONGROUPTABLE,
    controller.patchPermissionGroupTable
);
permissionGroupTablesRouter.delete(
    permissionGroupTables.DELETE_PERMISSIONGROUPTABLE,
    controller.deletePermissionGroupTable
);
permissionGroupTablesRouter.get(permissionGroupTables.GET_PERMISSIONGROUPTABLES, controller.getPermissionGroupTables);

export default permissionGroupTablesRouter;
