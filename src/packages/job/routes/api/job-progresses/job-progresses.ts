import { jobProgresses } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgress/JobProgressesController');
jobProgressesRouter.post(jobProgresses.POST_JOBPROGRESS, controller.createJobProgress);
jobProgressesRouter.put(jobProgresses.PUT_JOBPROGRESS, controller.updateJobProgress);
jobProgressesRouter.patch(jobProgresses.PATCH_JOBPROGRESS, controller.patchJobProgress);
jobProgressesRouter.get(jobProgresses.GET_JOBPROGRESSES, controller.getJobProgresses);
jobProgressesRouter.get(jobProgresses.GET_JOBPROGRESS, controller.getJobProgress);
jobProgressesRouter.delete(jobProgresses.DELETE_JOBPROGRESS, controller.deleteJobProgress);

export default jobProgressesRouter;
