import { permissionGroupResources } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupResourcesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/PermissionGroupResourcesController');

permissionGroupResourcesRouter.get(
    permissionGroupResources.GET_PERMISSIONGROUPRESOURCE,
    controller.getPermissionGroupResource
);
permissionGroupResourcesRouter.put(
    permissionGroupResources.PUT_PERMISSIONGROUPRESOURCE,
    controller.updatePermissionGroupResource
);
permissionGroupResourcesRouter.post(
    permissionGroupResources.POST_PERMISSIONGROUPRESOURCE,
    controller.createPermissionGroupResource
);
permissionGroupResourcesRouter.patch(
    permissionGroupResources.PATCH_PERMISSIONGROUPRESOURCE,
    controller.patchPermissionGroupResource
);
permissionGroupResourcesRouter.delete(
    permissionGroupResources.DELETE_PERMISSIONGROUPRESOURCE,
    controller.deletePermissionGroupResource
);
permissionGroupResourcesRouter.get(
    permissionGroupResources.GET_PERMISSIONGROUPRESOURCES,
    controller.getPermissionGroupResources
);

export default permissionGroupResourcesRouter;
