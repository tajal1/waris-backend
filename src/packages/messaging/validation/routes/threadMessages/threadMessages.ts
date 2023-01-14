import { threadMessages } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessagesValidationRouter: IRouter = NodeServer.server().router();

import { postThreadMessageValidator } from '../../schemas/threadMessage/postThreadMessage';
import { putThreadMessageValidator } from '../../schemas/threadMessage/putThreadMessage';
import { patchThreadMessageValidator } from '../../schemas/threadMessage/patchThreadMessage';

threadMessagesValidationRouter.post(threadMessages.POST_THREADMESSAGE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postThreadMessageValidator)
);
threadMessagesValidationRouter.put(threadMessages.PUT_THREADMESSAGE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putThreadMessageValidator)
);
threadMessagesValidationRouter.patch(threadMessages.PATCH_THREADMESSAGE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchThreadMessageValidator)
);

export default threadMessagesValidationRouter;
