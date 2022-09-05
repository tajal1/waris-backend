import { threadDraftAttachments } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftAttachmentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadDraftAttachment/ThreadDraftAttachmentsController');
threadDraftAttachmentsRouter.post(
    threadDraftAttachments.POST_THREADDRAFTATTACHMENT,
    controller.createThreadDraftAttachment
);
threadDraftAttachmentsRouter.put(
    threadDraftAttachments.PUT_THREADDRAFTATTACHMENT,
    controller.updateThreadDraftAttachment
);
threadDraftAttachmentsRouter.patch(
    threadDraftAttachments.PATCH_THREADDRAFTATTACHMENT,
    controller.patchThreadDraftAttachment
);
threadDraftAttachmentsRouter.get(
    threadDraftAttachments.GET_THREADDRAFTATTACHMENTS,
    controller.getThreadDraftAttachments
);
threadDraftAttachmentsRouter.get(threadDraftAttachments.GET_THREADDRAFTATTACHMENT, controller.getThreadDraftAttachment);
threadDraftAttachmentsRouter.delete(
    threadDraftAttachments.DELETE_THREADDRAFTATTACHMENT,
    controller.deleteThreadDraftAttachment
);

export default threadDraftAttachmentsRouter;
