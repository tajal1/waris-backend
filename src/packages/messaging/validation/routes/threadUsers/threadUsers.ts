import { threadUsers } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadUsersValidationRouter: IRouter = NodeServer.server().router();

import { postThreadUserValidator } from '../../schemas/threadUser/postThreadUser';
import { putThreadUserValidator } from '../../schemas/threadUser/putThreadUser';
import { patchThreadUserValidator } from '../../schemas/threadUser/patchThreadUser';

threadUsersValidationRouter.post(threadUsers.POST_THREADUSER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postThreadUserValidator)
);
threadUsersValidationRouter.put(threadUsers.PUT_THREADUSER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putThreadUserValidator)
);
threadUsersValidationRouter.patch(threadUsers.PATCH_THREADUSER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchThreadUserValidator)
);

export default threadUsersValidationRouter;
