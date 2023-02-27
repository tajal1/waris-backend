import { templateAccessRoles } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const templateAccessRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/TemplateAccessRolesController');

templateAccessRolesRouter.get(templateAccessRoles.GET_TEMPLATEACCESSROLE, controller.getTemplateAccessRole);
templateAccessRolesRouter.put(templateAccessRoles.PUT_TEMPLATEACCESSROLE, controller.updateTemplateAccessRole);
templateAccessRolesRouter.post(templateAccessRoles.POST_TEMPLATEACCESSROLE, controller.createTemplateAccessRole);
templateAccessRolesRouter.patch(templateAccessRoles.PATCH_TEMPLATEACCESSROLE, controller.patchTemplateAccessRole);
templateAccessRolesRouter.delete(templateAccessRoles.DELETE_TEMPLATEACCESSROLE, controller.deleteTemplateAccessRole);
templateAccessRolesRouter.get(templateAccessRoles.GET_TEMPLATEACCESSROLES, controller.getTemplateAccessRoles);

export default templateAccessRolesRouter;
