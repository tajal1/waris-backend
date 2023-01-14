import { threadMessageNotifications } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageNotificationsValidationRouter: IRouter = NodeServer.server().router();

import { postThreadMessageNotificationValidator } from '../../schemas/threadMessageNotification/postThreadMessageNotification';
import { putThreadMessageNotificationValidator } from '../../schemas/threadMessageNotification/putThreadMessageNotification';
import { patchThreadMessageNotificationValidator } from '../../schemas/threadMessageNotification/patchThreadMessageNotification';

threadMessageNotificationsValidationRouter.post(
    threadMessageNotifications.POST_THREADMESSAGENOTIFICATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postThreadMessageNotificationValidator)
);
threadMessageNotificationsValidationRouter.put(
    threadMessageNotifications.PUT_THREADMESSAGENOTIFICATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putThreadMessageNotificationValidator)
);
threadMessageNotificationsValidationRouter.patch(
    threadMessageNotifications.PATCH_THREADMESSAGENOTIFICATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchThreadMessageNotificationValidator)
);

export default threadMessageNotificationsValidationRouter;
