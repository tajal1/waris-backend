import { jobWorkStyles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobWorkStylesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobWorkStyle/JobWorkStylesController');
jobWorkStylesRouter.post(jobWorkStyles.POST_JOBWORKSTYLE, controller.createJobWorkStyle);
jobWorkStylesRouter.put(jobWorkStyles.PUT_JOBWORKSTYLE, controller.updateJobWorkStyle);
jobWorkStylesRouter.patch(jobWorkStyles.PATCH_JOBWORKSTYLE, controller.patchJobWorkStyle);
jobWorkStylesRouter.get(jobWorkStyles.GET_JOBWORKSTYLES, controller.getJobWorkStyles);
jobWorkStylesRouter.get(jobWorkStyles.GET_JOBWORKSTYLE, controller.getJobWorkStyle);
jobWorkStylesRouter.delete(jobWorkStyles.DELETE_JOBWORKSTYLE, controller.deleteJobWorkStyle);

export default jobWorkStylesRouter;
