import { messageTemplates } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageTemplatesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageTemplate/MessageTemplatesController');

messageTemplatesRouter.get(messageTemplates.GET_MESSAGETEMPLATE, controller.getMessageTemplate);
messageTemplatesRouter.put(messageTemplates.PUT_MESSAGETEMPLATE, controller.updateMessageTemplate);
messageTemplatesRouter.post(messageTemplates.POST_MESSAGETEMPLATE, controller.createMessageTemplate);
messageTemplatesRouter.patch(messageTemplates.PATCH_MESSAGETEMPLATE, controller.patchMessageTemplate);
messageTemplatesRouter.delete(messageTemplates.DELETE_MESSAGETEMPLATE, controller.deleteMessageTemplate);
messageTemplatesRouter.get(messageTemplates.GET_MESSAGETEMPLATES, controller.getMessageTemplates);

export default messageTemplatesRouter;
