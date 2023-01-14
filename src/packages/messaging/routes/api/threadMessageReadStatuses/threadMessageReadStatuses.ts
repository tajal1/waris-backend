import { threadMessageReadStatuses } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageReadStatusesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessageReadStatus/ThreadMessageReadStatusesController');

threadMessageReadStatusesRouter.get(
    threadMessageReadStatuses.GET_THREADMESSAGEREADSTATUS,
    controller.getThreadMessageReadStatus
);
threadMessageReadStatusesRouter.put(
    threadMessageReadStatuses.PUT_THREADMESSAGEREADSTATUS,
    controller.updateThreadMessageReadStatus
);
threadMessageReadStatusesRouter.post(
    threadMessageReadStatuses.POST_THREADMESSAGEREADSTATUS,
    controller.createThreadMessageReadStatus
);
threadMessageReadStatusesRouter.patch(
    threadMessageReadStatuses.PATCH_THREADMESSAGEREADSTATUS,
    controller.patchThreadMessageReadStatus
);
threadMessageReadStatusesRouter.delete(
    threadMessageReadStatuses.DELETE_THREADMESSAGEREADSTATUS,
    controller.deleteThreadMessageReadStatus
);
threadMessageReadStatusesRouter.get(
    threadMessageReadStatuses.GET_THREADMESSAGEREADSTATUSES,
    controller.getThreadMessageReadStatuses
);

export default threadMessageReadStatusesRouter;
