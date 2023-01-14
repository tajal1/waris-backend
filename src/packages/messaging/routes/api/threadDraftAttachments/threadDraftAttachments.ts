import { threadDraftAttachments } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftAttachmentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadDraftAttachment/ThreadDraftAttachmentsController');

threadDraftAttachmentsRouter.get(threadDraftAttachments.GET_THREADDRAFTATTACHMENT, controller.getThreadDraftAttachment);
threadDraftAttachmentsRouter.put(
    threadDraftAttachments.PUT_THREADDRAFTATTACHMENT,
    controller.updateThreadDraftAttachment
);
threadDraftAttachmentsRouter.post(
    threadDraftAttachments.POST_THREADDRAFTATTACHMENT,
    controller.createThreadDraftAttachment
);
threadDraftAttachmentsRouter.patch(
    threadDraftAttachments.PATCH_THREADDRAFTATTACHMENT,
    controller.patchThreadDraftAttachment
);
threadDraftAttachmentsRouter.delete(
    threadDraftAttachments.DELETE_THREADDRAFTATTACHMENT,
    controller.deleteThreadDraftAttachment
);
threadDraftAttachmentsRouter.get(
    threadDraftAttachments.GET_THREADDRAFTATTACHMENTS,
    controller.getThreadDraftAttachments
);

export default threadDraftAttachmentsRouter;
