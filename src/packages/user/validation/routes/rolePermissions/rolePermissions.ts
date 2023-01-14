import { rolePermissions } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const rolePermissionsValidationRouter: IRouter = NodeServer.server().router();

import { postRolePermissionValidator } from '../../schemas/rolePermission/postRolePermission';
import { putRolePermissionValidator } from '../../schemas/rolePermission/putRolePermission';
import { patchRolePermissionValidator } from '../../schemas/rolePermission/patchRolePermission';

rolePermissionsValidationRouter.post(rolePermissions.POST_ROLEPERMISSION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postRolePermissionValidator)
);
rolePermissionsValidationRouter.put(rolePermissions.PUT_ROLEPERMISSION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putRolePermissionValidator)
);
rolePermissionsValidationRouter.patch(rolePermissions.PATCH_ROLEPERMISSION, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchRolePermissionValidator)
);

export default rolePermissionsValidationRouter;
