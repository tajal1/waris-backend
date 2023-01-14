import { jobProgresses } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressesValidationRouter: IRouter = NodeServer.server().router();

import { postJobProgressValidator } from '../../schemas/jobProgress/postJobProgress';
import { putJobProgressValidator } from '../../schemas/jobProgress/putJobProgress';
import { patchJobProgressValidator } from '../../schemas/jobProgress/patchJobProgress';

jobProgressesValidationRouter.post(jobProgresses.POST_JOBPROGRESS, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postJobProgressValidator)
);
jobProgressesValidationRouter.put(jobProgresses.PUT_JOBPROGRESS, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putJobProgressValidator)
);
jobProgressesValidationRouter.patch(jobProgresses.PATCH_JOBPROGRESS, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchJobProgressValidator)
);

export default jobProgressesValidationRouter;
