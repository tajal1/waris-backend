import { resources } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const resourcesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/ResourcesController');

resourcesRouter.get(resources.GET_RESOURCE, controller.getResource);
resourcesRouter.put(resources.PUT_RESOURCE, controller.updateResource);
resourcesRouter.post(resources.POST_RESOURCE, controller.createResource);
resourcesRouter.patch(resources.PATCH_RESOURCE, controller.patchResource);
resourcesRouter.delete(resources.DELETE_RESOURCE, controller.deleteResource);
resourcesRouter.get(resources.GET_RESOURCES, controller.getResources);

export default resourcesRouter;
