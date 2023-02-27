import { permissionGroupResources } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupResourcesValidationRouter: IRouter = NodeServer.server().router();

import { postPermissionGroupResourceValidator } from '../schemas/postPermissionGroupResource';
import { putPermissionGroupResourceValidator } from '../schemas/putPermissionGroupResource';
import { patchPermissionGroupResourceValidator } from '../schemas/patchPermissionGroupResource';

permissionGroupResourcesValidationRouter.post(
    permissionGroupResources.POST_PERMISSIONGROUPRESOURCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPermissionGroupResourceValidator)
);
permissionGroupResourcesValidationRouter.put(
    permissionGroupResources.PUT_PERMISSIONGROUPRESOURCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPermissionGroupResourceValidator)
);
permissionGroupResourcesValidationRouter.patch(
    permissionGroupResources.PATCH_PERMISSIONGROUPRESOURCE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPermissionGroupResourceValidator)
);

export default permissionGroupResourcesValidationRouter;
