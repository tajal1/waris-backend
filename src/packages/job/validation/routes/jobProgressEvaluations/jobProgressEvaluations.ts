import { jobProgressEvaluations } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressEvaluationsValidationRouter: IRouter = NodeServer.server().router();

import { postJobProgressEvaluationValidator } from '../../schemas/jobProgressEvaluation/postJobProgressEvaluation';
import { putJobProgressEvaluationValidator } from '../../schemas/jobProgressEvaluation/putJobProgressEvaluation';
import { patchJobProgressEvaluationValidator } from '../../schemas/jobProgressEvaluation/patchJobProgressEvaluation';

jobProgressEvaluationsValidationRouter.post(
    jobProgressEvaluations.POST_JOBPROGRESSEVALUATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postJobProgressEvaluationValidator)
);
jobProgressEvaluationsValidationRouter.put(
    jobProgressEvaluations.PUT_JOBPROGRESSEVALUATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putJobProgressEvaluationValidator)
);
jobProgressEvaluationsValidationRouter.patch(
    jobProgressEvaluations.PATCH_JOBPROGRESSEVALUATION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchJobProgressEvaluationValidator)
);

export default jobProgressEvaluationsValidationRouter;
