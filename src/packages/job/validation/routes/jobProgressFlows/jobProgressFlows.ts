import { jobProgressFlows } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressFlowsValidationRouter: IRouter = NodeServer.server().router();

import { postJobProgressFlowValidator } from '../../schemas/jobProgressFlow/postJobProgressFlow';
import { putJobProgressFlowValidator } from '../../schemas/jobProgressFlow/putJobProgressFlow';
import { patchJobProgressFlowValidator } from '../../schemas/jobProgressFlow/patchJobProgressFlow';

jobProgressFlowsValidationRouter.post(jobProgressFlows.POST_JOBPROGRESSFLOW, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postJobProgressFlowValidator)
);
jobProgressFlowsValidationRouter.put(jobProgressFlows.PUT_JOBPROGRESSFLOW, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putJobProgressFlowValidator)
);
jobProgressFlowsValidationRouter.patch(jobProgressFlows.PATCH_JOBPROGRESSFLOW, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchJobProgressFlowValidator)
);

export default jobProgressFlowsValidationRouter;
