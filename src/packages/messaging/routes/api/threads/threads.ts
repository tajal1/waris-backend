import { threads } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/thread/ThreadsController');

threadsRouter.get(threads.GET_THREAD, controller.getThread);
threadsRouter.put(threads.PUT_THREAD, controller.updateThread);
threadsRouter.post(threads.POST_THREAD, controller.createThread);
threadsRouter.patch(threads.PATCH_THREAD, controller.patchThread);
threadsRouter.delete(threads.DELETE_THREAD, controller.deleteThread);
threadsRouter.get(threads.GET_THREADS, controller.getThreads);

export default threadsRouter;
