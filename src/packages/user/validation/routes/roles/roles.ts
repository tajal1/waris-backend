import { roles } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const rolesValidationRouter: IRouter = NodeServer.server().router();

import { postRoleValidator } from '../../schemas/role/postRole';
import { putRoleValidator } from '../../schemas/role/putRole';
import { patchRoleValidator } from '../../schemas/role/patchRole';

rolesValidationRouter.post(roles.POST_ROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postRoleValidator)
);
rolesValidationRouter.put(roles.PUT_ROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putRoleValidator)
);
rolesValidationRouter.patch(roles.PATCH_ROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchRoleValidator)
);

export default rolesValidationRouter;
