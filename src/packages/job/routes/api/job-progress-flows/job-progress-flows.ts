import { jobProgressFlows } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressFlowsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgressFlow/JobProgressFlowsController');
jobProgressFlowsRouter.post(jobProgressFlows.POST_JOBPROGRESSFLOW, controller.createJobProgressFlow);
jobProgressFlowsRouter.put(jobProgressFlows.PUT_JOBPROGRESSFLOW, controller.updateJobProgressFlow);
jobProgressFlowsRouter.patch(jobProgressFlows.PATCH_JOBPROGRESSFLOW, controller.patchJobProgressFlow);
jobProgressFlowsRouter.get(jobProgressFlows.GET_JOBPROGRESSFLOWS, controller.getJobProgressFlows);
jobProgressFlowsRouter.get(jobProgressFlows.GET_JOBPROGRESSFLOW, controller.getJobProgressFlow);
jobProgressFlowsRouter.delete(jobProgressFlows.DELETE_JOBPROGRESSFLOW, controller.deleteJobProgressFlow);

export default jobProgressFlowsRouter;
