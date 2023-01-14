import { threadMessageAttachments } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageAttachmentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessageAttachment/ThreadMessageAttachmentsController');

threadMessageAttachmentsRouter.get(
    threadMessageAttachments.GET_THREADMESSAGEATTACHMENT,
    controller.getThreadMessageAttachment
);
threadMessageAttachmentsRouter.put(
    threadMessageAttachments.PUT_THREADMESSAGEATTACHMENT,
    controller.updateThreadMessageAttachment
);
threadMessageAttachmentsRouter.post(
    threadMessageAttachments.POST_THREADMESSAGEATTACHMENT,
    controller.createThreadMessageAttachment
);
threadMessageAttachmentsRouter.patch(
    threadMessageAttachments.PATCH_THREADMESSAGEATTACHMENT,
    controller.patchThreadMessageAttachment
);
threadMessageAttachmentsRouter.delete(
    threadMessageAttachments.DELETE_THREADMESSAGEATTACHMENT,
    controller.deleteThreadMessageAttachment
);
threadMessageAttachmentsRouter.get(
    threadMessageAttachments.GET_THREADMESSAGEATTACHMENTS,
    controller.getThreadMessageAttachments
);

export default threadMessageAttachmentsRouter;
