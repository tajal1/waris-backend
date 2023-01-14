import { agencyRolePermissions } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyRolePermissionsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyRolePermissionValidator } from '../../schemas/agencyRolePermission/postAgencyRolePermission';
import { putAgencyRolePermissionValidator } from '../../schemas/agencyRolePermission/putAgencyRolePermission';
import { patchAgencyRolePermissionValidator } from '../../schemas/agencyRolePermission/patchAgencyRolePermission';

agencyRolePermissionsValidationRouter.post(
    agencyRolePermissions.POST_AGENCYROLEPERMISSION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyRolePermissionValidator)
);
agencyRolePermissionsValidationRouter.put(
    agencyRolePermissions.PUT_AGENCYROLEPERMISSION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyRolePermissionValidator)
);
agencyRolePermissionsValidationRouter.patch(
    agencyRolePermissions.PATCH_AGENCYROLEPERMISSION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyRolePermissionValidator)
);

export default agencyRolePermissionsValidationRouter;
