import { resources } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const resourcesValidationRouter: IRouter = NodeServer.server().router();

import { postResourceValidator } from '../schemas/postResource';
import { putResourceValidator } from '../schemas/putResource';
import { patchResourceValidator } from '../schemas/patchResource';

resourcesValidationRouter.post(resources.POST_RESOURCE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postResourceValidator)
);
resourcesValidationRouter.put(resources.PUT_RESOURCE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putResourceValidator)
);
resourcesValidationRouter.patch(resources.PATCH_RESOURCE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchResourceValidator)
);

export default resourcesValidationRouter;
