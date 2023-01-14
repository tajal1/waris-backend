import { permissionTables } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionTablesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/permissionTable/PermissionTablesController');

permissionTablesRouter.get(permissionTables.GET_PERMISSIONTABLE, controller.getPermissionTable);
permissionTablesRouter.put(permissionTables.PUT_PERMISSIONTABLE, controller.updatePermissionTable);
permissionTablesRouter.post(permissionTables.POST_PERMISSIONTABLE, controller.createPermissionTable);
permissionTablesRouter.patch(permissionTables.PATCH_PERMISSIONTABLE, controller.patchPermissionTable);
permissionTablesRouter.delete(permissionTables.DELETE_PERMISSIONTABLE, controller.deletePermissionTable);
permissionTablesRouter.get(permissionTables.GET_PERMISSIONTABLES, controller.getPermissionTables);

export default permissionTablesRouter;
