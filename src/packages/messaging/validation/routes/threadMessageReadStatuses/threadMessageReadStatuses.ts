import { threadMessageReadStatuses } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageReadStatusesValidationRouter: IRouter = NodeServer.server().router();

import { postThreadMessageReadStatusValidator } from '../../schemas/threadMessageReadStatus/postThreadMessageReadStatus';
import { putThreadMessageReadStatusValidator } from '../../schemas/threadMessageReadStatus/putThreadMessageReadStatus';
import { patchThreadMessageReadStatusValidator } from '../../schemas/threadMessageReadStatus/patchThreadMessageReadStatus';

threadMessageReadStatusesValidationRouter.post(
    threadMessageReadStatuses.POST_THREADMESSAGEREADSTATUS,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postThreadMessageReadStatusValidator)
);
threadMessageReadStatusesValidationRouter.put(
    threadMessageReadStatuses.PUT_THREADMESSAGEREADSTATUS,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putThreadMessageReadStatusValidator)
);
threadMessageReadStatusesValidationRouter.patch(
    threadMessageReadStatuses.PATCH_THREADMESSAGEREADSTATUS,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchThreadMessageReadStatusValidator)
);

export default threadMessageReadStatusesValidationRouter;
