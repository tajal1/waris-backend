import { jobProgressMemos } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProgressMemosValidationRouter: IRouter = NodeServer.server().router();

import { postJobProgressMemoValidator } from '../../schemas/jobProgressMemo/postJobProgressMemo';
import { putJobProgressMemoValidator } from '../../schemas/jobProgressMemo/putJobProgressMemo';
import { patchJobProgressMemoValidator } from '../../schemas/jobProgressMemo/patchJobProgressMemo';

jobProgressMemosValidationRouter.post(jobProgressMemos.POST_JOBPROGRESSMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postJobProgressMemoValidator)
);
jobProgressMemosValidationRouter.put(jobProgressMemos.PUT_JOBPROGRESSMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putJobProgressMemoValidator)
);
jobProgressMemosValidationRouter.patch(jobProgressMemos.PATCH_JOBPROGRESSMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchJobProgressMemoValidator)
);

export default jobProgressMemosValidationRouter;
