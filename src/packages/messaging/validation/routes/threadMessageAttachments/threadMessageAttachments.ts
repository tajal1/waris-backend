import { threadMessageAttachments } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageAttachmentsValidationRouter: IRouter = NodeServer.server().router();

import { postThreadMessageAttachmentValidator } from '../../schemas/threadMessageAttachment/postThreadMessageAttachment';
import { putThreadMessageAttachmentValidator } from '../../schemas/threadMessageAttachment/putThreadMessageAttachment';
import { patchThreadMessageAttachmentValidator } from '../../schemas/threadMessageAttachment/patchThreadMessageAttachment';

threadMessageAttachmentsValidationRouter.post(
    threadMessageAttachments.POST_THREADMESSAGEATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postThreadMessageAttachmentValidator)
);
threadMessageAttachmentsValidationRouter.put(
    threadMessageAttachments.PUT_THREADMESSAGEATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putThreadMessageAttachmentValidator)
);
threadMessageAttachmentsValidationRouter.patch(
    threadMessageAttachments.PATCH_THREADMESSAGEATTACHMENT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchThreadMessageAttachmentValidator)
);

export default threadMessageAttachmentsValidationRouter;
