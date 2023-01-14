import { threadMessageNotifications } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageNotificationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessageNotification/ThreadMessageNotificationsController');

threadMessageNotificationsRouter.get(
    threadMessageNotifications.GET_THREADMESSAGENOTIFICATION,
    controller.getThreadMessageNotification
);
threadMessageNotificationsRouter.put(
    threadMessageNotifications.PUT_THREADMESSAGENOTIFICATION,
    controller.updateThreadMessageNotification
);
threadMessageNotificationsRouter.post(
    threadMessageNotifications.POST_THREADMESSAGENOTIFICATION,
    controller.createThreadMessageNotification
);
threadMessageNotificationsRouter.patch(
    threadMessageNotifications.PATCH_THREADMESSAGENOTIFICATION,
    controller.patchThreadMessageNotification
);
threadMessageNotificationsRouter.delete(
    threadMessageNotifications.DELETE_THREADMESSAGENOTIFICATION,
    controller.deleteThreadMessageNotification
);
threadMessageNotificationsRouter.get(
    threadMessageNotifications.GET_THREADMESSAGENOTIFICATIONS,
    controller.getThreadMessageNotifications
);

export default threadMessageNotificationsRouter;
