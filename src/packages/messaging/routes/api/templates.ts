import { templates } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const templatesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/TemplatesController');

templatesRouter.get(templates.GET_TEMPLATE, controller.getTemplate);
templatesRouter.put(templates.PUT_TEMPLATE, controller.updateTemplate);
templatesRouter.post(templates.POST_TEMPLATE, controller.createTemplate);
templatesRouter.patch(templates.PATCH_TEMPLATE, controller.patchTemplate);
templatesRouter.delete(templates.DELETE_TEMPLATE, controller.deleteTemplate);
templatesRouter.get(templates.GET_TEMPLATES, controller.getTemplates);

export default templatesRouter;
