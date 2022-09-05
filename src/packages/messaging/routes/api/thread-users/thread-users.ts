import { threadUsers } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadUsersRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadUser/ThreadUsersController');
threadUsersRouter.post(threadUsers.POST_THREADUSER, controller.createThreadUser);
threadUsersRouter.put(threadUsers.PUT_THREADUSER, controller.updateThreadUser);
threadUsersRouter.patch(threadUsers.PATCH_THREADUSER, controller.patchThreadUser);
threadUsersRouter.get(threadUsers.GET_THREADUSERS, controller.getThreadUsers);
threadUsersRouter.get(threadUsers.GET_THREADUSER, controller.getThreadUser);
threadUsersRouter.delete(threadUsers.DELETE_THREADUSER, controller.deleteThreadUser);

export default threadUsersRouter;
