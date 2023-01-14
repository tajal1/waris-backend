import { messageTemplateAccessRoles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageTemplateAccessRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageTemplateAccessRole/MessageTemplateAccessRolesController');

messageTemplateAccessRolesRouter.get(
    messageTemplateAccessRoles.GET_MESSAGETEMPLATEACCESSROLE,
    controller.getMessageTemplateAccessRole
);
messageTemplateAccessRolesRouter.put(
    messageTemplateAccessRoles.PUT_MESSAGETEMPLATEACCESSROLE,
    controller.updateMessageTemplateAccessRole
);
messageTemplateAccessRolesRouter.post(
    messageTemplateAccessRoles.POST_MESSAGETEMPLATEACCESSROLE,
    controller.createMessageTemplateAccessRole
);
messageTemplateAccessRolesRouter.patch(
    messageTemplateAccessRoles.PATCH_MESSAGETEMPLATEACCESSROLE,
    controller.patchMessageTemplateAccessRole
);
messageTemplateAccessRolesRouter.delete(
    messageTemplateAccessRoles.DELETE_MESSAGETEMPLATEACCESSROLE,
    controller.deleteMessageTemplateAccessRole
);
messageTemplateAccessRolesRouter.get(
    messageTemplateAccessRoles.GET_MESSAGETEMPLATEACCESSROLES,
    controller.getMessageTemplateAccessRoles
);

export default messageTemplateAccessRolesRouter;
