import { threadDrafts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/threadDraft/ThreadDraftsController');
threadDraftsRouter.post(threadDrafts.POST_THREADDRAFT, controller.createThreadDraft);
threadDraftsRouter.put(threadDrafts.PUT_THREADDRAFT, controller.updateThreadDraft);
threadDraftsRouter.patch(threadDrafts.PATCH_THREADDRAFT, controller.patchThreadDraft);
threadDraftsRouter.get(threadDrafts.GET_THREADDRAFTS, controller.getThreadDrafts);
threadDraftsRouter.get(threadDrafts.GET_THREADDRAFT, controller.getThreadDraft);
threadDraftsRouter.delete(threadDrafts.DELETE_THREADDRAFT, controller.deleteThreadDraft);

export default threadDraftsRouter;
