import { threadMessageAttachments } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageAttachmentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessageAttachment/ThreadMessageAttachmentsController');
threadMessageAttachmentsRouter.post(
    threadMessageAttachments.POST_THREADMESSAGEATTACHMENT,
    controller.createThreadMessageAttachment
);
threadMessageAttachmentsRouter.put(
    threadMessageAttachments.PUT_THREADMESSAGEATTACHMENT,
    controller.updateThreadMessageAttachment
);
threadMessageAttachmentsRouter.patch(
    threadMessageAttachments.PATCH_THREADMESSAGEATTACHMENT,
    controller.patchThreadMessageAttachment
);
threadMessageAttachmentsRouter.get(
    threadMessageAttachments.GET_THREADMESSAGEATTACHMENTS,
    controller.getThreadMessageAttachments
);
threadMessageAttachmentsRouter.get(
    threadMessageAttachments.GET_THREADMESSAGEATTACHMENT,
    controller.getThreadMessageAttachment
);
threadMessageAttachmentsRouter.delete(
    threadMessageAttachments.DELETE_THREADMESSAGEATTACHMENT,
    controller.deleteThreadMessageAttachment
);

export default threadMessageAttachmentsRouter;
