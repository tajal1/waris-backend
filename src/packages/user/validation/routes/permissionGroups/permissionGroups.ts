import { permissionGroups } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupsValidationRouter: IRouter = NodeServer.server().router();

import { postPermissionGroupValidator } from '../../schemas/permissionGroup/postPermissionGroup';
import { putPermissionGroupValidator } from '../../schemas/permissionGroup/putPermissionGroup';
import { patchPermissionGroupValidator } from '../../schemas/permissionGroup/patchPermissionGroup';

permissionGroupsValidationRouter.post(permissionGroups.POST_PERMISSIONGROUP, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPermissionGroupValidator)
);
permissionGroupsValidationRouter.put(permissionGroups.PUT_PERMISSIONGROUP, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPermissionGroupValidator)
);
permissionGroupsValidationRouter.patch(permissionGroups.PATCH_PERMISSIONGROUP, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPermissionGroupValidator)
);

export default permissionGroupsValidationRouter;
