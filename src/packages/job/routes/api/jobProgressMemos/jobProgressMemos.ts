import { jobProgressMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgressMemo/JobProgressMemosController');

jobProgressMemosRouter.get(jobProgressMemos.GET_JOBPROGRESSMEMO, controller.getJobProgressMemo);
jobProgressMemosRouter.put(jobProgressMemos.PUT_JOBPROGRESSMEMO, controller.updateJobProgressMemo);
jobProgressMemosRouter.post(jobProgressMemos.POST_JOBPROGRESSMEMO, controller.createJobProgressMemo);
jobProgressMemosRouter.patch(jobProgressMemos.PATCH_JOBPROGRESSMEMO, controller.patchJobProgressMemo);
jobProgressMemosRouter.delete(jobProgressMemos.DELETE_JOBPROGRESSMEMO, controller.deleteJobProgressMemo);
jobProgressMemosRouter.get(jobProgressMemos.GET_JOBPROGRESSMEMOS, controller.getJobProgressMemos);

export default jobProgressMemosRouter;
