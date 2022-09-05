import { messageTemplates } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const messageTemplatesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/messageTemplate/MessageTemplatesController');
messageTemplatesRouter.post(messageTemplates.POST_MESSAGETEMPLATE, controller.createMessageTemplate);
messageTemplatesRouter.put(messageTemplates.PUT_MESSAGETEMPLATE, controller.updateMessageTemplate);
messageTemplatesRouter.patch(messageTemplates.PATCH_MESSAGETEMPLATE, controller.patchMessageTemplate);
messageTemplatesRouter.get(messageTemplates.GET_MESSAGETEMPLATES, controller.getMessageTemplates);
messageTemplatesRouter.get(messageTemplates.GET_MESSAGETEMPLATE, controller.getMessageTemplate);
messageTemplatesRouter.delete(messageTemplates.DELETE_MESSAGETEMPLATE, controller.deleteMessageTemplate);

export default messageTemplatesRouter;
