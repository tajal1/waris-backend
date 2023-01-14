import { jobProgressEvaluations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressEvaluationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProgressEvaluation/JobProgressEvaluationsController');

jobProgressEvaluationsRouter.get(jobProgressEvaluations.GET_JOBPROGRESSEVALUATION, controller.getJobProgressEvaluation);
jobProgressEvaluationsRouter.put(
    jobProgressEvaluations.PUT_JOBPROGRESSEVALUATION,
    controller.updateJobProgressEvaluation
);
jobProgressEvaluationsRouter.post(
    jobProgressEvaluations.POST_JOBPROGRESSEVALUATION,
    controller.createJobProgressEvaluation
);
jobProgressEvaluationsRouter.patch(
    jobProgressEvaluations.PATCH_JOBPROGRESSEVALUATION,
    controller.patchJobProgressEvaluation
);
jobProgressEvaluationsRouter.delete(
    jobProgressEvaluations.DELETE_JOBPROGRESSEVALUATION,
    controller.deleteJobProgressEvaluation
);
jobProgressEvaluationsRouter.get(
    jobProgressEvaluations.GET_JOBPROGRESSEVALUATIONS,
    controller.getJobProgressEvaluations
);

export default jobProgressEvaluationsRouter;
