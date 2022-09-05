import { threadMessageReadStatuses } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadMessageReadStatusesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadMessageReadStatus/ThreadMessageReadStatusesController');
threadMessageReadStatusesRouter.post(
    threadMessageReadStatuses.POST_THREADMESSAGEREADSTATUS,
    controller.createThreadMessageReadStatus
);
threadMessageReadStatusesRouter.put(
    threadMessageReadStatuses.PUT_THREADMESSAGEREADSTATUS,
    controller.updateThreadMessageReadStatus
);
threadMessageReadStatusesRouter.patch(
    threadMessageReadStatuses.PATCH_THREADMESSAGEREADSTATUS,
    controller.patchThreadMessageReadStatus
);
threadMessageReadStatusesRouter.get(
    threadMessageReadStatuses.GET_THREADMESSAGEREADSTATUSES,
    controller.getThreadMessageReadStatuses
);
threadMessageReadStatusesRouter.get(
    threadMessageReadStatuses.GET_THREADMESSAGEREADSTATUS,
    controller.getThreadMessageReadStatus
);
threadMessageReadStatusesRouter.delete(
    threadMessageReadStatuses.DELETE_THREADMESSAGEREADSTATUS,
    controller.deleteThreadMessageReadStatus
);

export default threadMessageReadStatusesRouter;
