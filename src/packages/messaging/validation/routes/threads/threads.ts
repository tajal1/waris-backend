import { threads } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const threadsValidationRouter: IRouter = NodeServer.server().router();

import { postThreadValidator } from '../../schemas/thread/postThread';
import { putThreadValidator } from '../../schemas/thread/putThread';
import { patchThreadValidator } from '../../schemas/thread/patchThread';

threadsValidationRouter.post(threads.POST_THREAD, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postThreadValidator)
);
threadsValidationRouter.put(threads.PUT_THREAD, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putThreadValidator)
);
threadsValidationRouter.patch(threads.PATCH_THREAD, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchThreadValidator)
);

export default threadsValidationRouter;
