import { threadDrafts } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadDraftsValidationRouter: IRouter = NodeServer.server().router();

import { postThreadDraftValidator } from '../../schemas/threadDraft/postThreadDraft';
import { putThreadDraftValidator } from '../../schemas/threadDraft/putThreadDraft';
import { patchThreadDraftValidator } from '../../schemas/threadDraft/patchThreadDraft';

threadDraftsValidationRouter.post(threadDrafts.POST_THREADDRAFT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postThreadDraftValidator)
);
threadDraftsValidationRouter.put(threadDrafts.PUT_THREADDRAFT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putThreadDraftValidator)
);
threadDraftsValidationRouter.patch(threadDrafts.PATCH_THREADDRAFT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchThreadDraftValidator)
);

export default threadDraftsValidationRouter;
