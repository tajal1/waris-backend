import { jobProgresses } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgress/JobProgressesController');

jobProgressesRouter.get(jobProgresses.GET_JOBPROGRESS, controller.getJobProgress);
jobProgressesRouter.put(jobProgresses.PUT_JOBPROGRESS, controller.updateJobProgress);
jobProgressesRouter.post(jobProgresses.POST_JOBPROGRESS, controller.createJobProgress);
jobProgressesRouter.patch(jobProgresses.PATCH_JOBPROGRESS, controller.patchJobProgress);
jobProgressesRouter.delete(jobProgresses.DELETE_JOBPROGRESS, controller.deleteJobProgress);
jobProgressesRouter.get(jobProgresses.GET_JOBPROGRESSES, controller.getJobProgresses);

export default jobProgressesRouter;
