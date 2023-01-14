import { permissionGroupTables } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionGroupTablesValidationRouter: IRouter = NodeServer.server().router();

import { postPermissionGroupTableValidator } from '../../schemas/permissionGroupTable/postPermissionGroupTable';
import { putPermissionGroupTableValidator } from '../../schemas/permissionGroupTable/putPermissionGroupTable';
import { patchPermissionGroupTableValidator } from '../../schemas/permissionGroupTable/patchPermissionGroupTable';

permissionGroupTablesValidationRouter.post(
    permissionGroupTables.POST_PERMISSIONGROUPTABLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPermissionGroupTableValidator)
);
permissionGroupTablesValidationRouter.put(
    permissionGroupTables.PUT_PERMISSIONGROUPTABLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPermissionGroupTableValidator)
);
permissionGroupTablesValidationRouter.patch(
    permissionGroupTables.PATCH_PERMISSIONGROUPTABLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPermissionGroupTableValidator)
);

export default permissionGroupTablesValidationRouter;
