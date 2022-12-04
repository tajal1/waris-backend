import { jobProgressEvalutions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressEvalutionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgressEvalution/JobProgressEvalutionsController');
jobProgressEvalutionsRouter.post(
    jobProgressEvalutions.POST_JOBPROGRESSEVALUTION,
    controller.createJobProgressEvalution
);
jobProgressEvalutionsRouter.put(jobProgressEvalutions.PUT_JOBPROGRESSEVALUTION, controller.updateJobProgressEvalution);
jobProgressEvalutionsRouter.patch(
    jobProgressEvalutions.PATCH_JOBPROGRESSEVALUTION,
    controller.patchJobProgressEvalution
);
jobProgressEvalutionsRouter.get(jobProgressEvalutions.GET_JOBPROGRESSEVALUTIONS, controller.getJobProgressEvalutions);
jobProgressEvalutionsRouter.get(jobProgressEvalutions.GET_JOBPROGRESSEVALUTION, controller.getJobProgressEvalution);
jobProgressEvalutionsRouter.delete(
    jobProgressEvalutions.DELETE_JOBPROGRESSEVALUTION,
    controller.deleteJobProgressEvalution
);

export default jobProgressEvalutionsRouter;
