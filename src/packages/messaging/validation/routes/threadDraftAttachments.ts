import { threadDraftAttachments } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftAttachmentsValidationRouter: IRouter = NodeServer.server().router();

import { postThreadDraftAttachmentValidator } from '../schemas/postThreadDraftAttachment';
import { putThreadDraftAttachmentValidator } from '../schemas/putThreadDraftAttachment';
import { patchThreadDraftAttachmentValidator } from '../schemas/patchThreadDraftAttachment';

threadDraftAttachmentsValidationRouter.post(
    threadDraftAttachments.POST_THREADDRAFTATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postThreadDraftAttachmentValidator)
);
threadDraftAttachmentsValidationRouter.put(
    threadDraftAttachments.PUT_THREADDRAFTATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putThreadDraftAttachmentValidator)
);
threadDraftAttachmentsValidationRouter.patch(
    threadDraftAttachments.PATCH_THREADDRAFTATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchThreadDraftAttachmentValidator)
);

export default threadDraftAttachmentsValidationRouter;
