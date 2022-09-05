import { threadMessages } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessagesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessage/ThreadMessagesController');
threadMessagesRouter.post(threadMessages.POST_THREADMESSAGE, controller.createThreadMessage);
threadMessagesRouter.put(threadMessages.PUT_THREADMESSAGE, controller.updateThreadMessage);
threadMessagesRouter.patch(threadMessages.PATCH_THREADMESSAGE, controller.patchThreadMessage);
threadMessagesRouter.get(threadMessages.GET_THREADMESSAGES, controller.getThreadMessages);
threadMessagesRouter.get(threadMessages.GET_THREADMESSAGE, controller.getThreadMessage);
threadMessagesRouter.delete(threadMessages.DELETE_THREADMESSAGE, controller.deleteThreadMessage);

export default threadMessagesRouter;
