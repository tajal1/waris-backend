import { permissionTables } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const permissionTablesValidationRouter: IRouter = NodeServer.server().router();

import { postPermissionTableValidator } from '../../schemas/permissionTable/postPermissionTable';
import { putPermissionTableValidator } from '../../schemas/permissionTable/putPermissionTable';
import { patchPermissionTableValidator } from '../../schemas/permissionTable/patchPermissionTable';

permissionTablesValidationRouter.post(permissionTables.POST_PERMISSIONTABLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPermissionTableValidator)
);
permissionTablesValidationRouter.put(permissionTables.PUT_PERMISSIONTABLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPermissionTableValidator)
);
permissionTablesValidationRouter.patch(permissionTables.PATCH_PERMISSIONTABLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPermissionTableValidator)
);

export default permissionTablesValidationRouter;
