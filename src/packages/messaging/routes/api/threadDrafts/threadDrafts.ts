import { threadDrafts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadDraft/ThreadDraftsController');

threadDraftsRouter.get(threadDrafts.GET_THREADDRAFT, controller.getThreadDraft);
threadDraftsRouter.put(threadDrafts.PUT_THREADDRAFT, controller.updateThreadDraft);
threadDraftsRouter.post(threadDrafts.POST_THREADDRAFT, controller.createThreadDraft);
threadDraftsRouter.patch(threadDrafts.PATCH_THREADDRAFT, controller.patchThreadDraft);
threadDraftsRouter.delete(threadDrafts.DELETE_THREADDRAFT, controller.deleteThreadDraft);
threadDraftsRouter.get(threadDrafts.GET_THREADDRAFTS, controller.getThreadDrafts);

export default threadDraftsRouter;
