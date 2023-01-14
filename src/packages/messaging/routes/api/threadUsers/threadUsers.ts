import { threadUsers } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadUsersRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadUser/ThreadUsersController');

threadUsersRouter.get(threadUsers.GET_THREADUSER, controller.getThreadUser);
threadUsersRouter.put(threadUsers.PUT_THREADUSER, controller.updateThreadUser);
threadUsersRouter.post(threadUsers.POST_THREADUSER, controller.createThreadUser);
threadUsersRouter.patch(threadUsers.PATCH_THREADUSER, controller.patchThreadUser);
threadUsersRouter.delete(threadUsers.DELETE_THREADUSER, controller.deleteThreadUser);
threadUsersRouter.get(threadUsers.GET_THREADUSERS, controller.getThreadUsers);

export default threadUsersRouter;
