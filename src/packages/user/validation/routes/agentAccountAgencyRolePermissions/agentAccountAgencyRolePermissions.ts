import { agentAccountAgencyRolePermissions } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyRolePermissionsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyRolePermissionValidator } from '../../schemas/agentAccountAgencyRolePermission/postAgentAccountAgencyRolePermission';
import { putAgentAccountAgencyRolePermissionValidator } from '../../schemas/agentAccountAgencyRolePermission/putAgentAccountAgencyRolePermission';
import { patchAgentAccountAgencyRolePermissionValidator } from '../../schemas/agentAccountAgencyRolePermission/patchAgentAccountAgencyRolePermission';

agentAccountAgencyRolePermissionsValidationRouter.post(
    agentAccountAgencyRolePermissions.POST_AGENTACCOUNTAGENCYROLEPERMISSION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgentAccountAgencyRolePermissionValidator)
);
agentAccountAgencyRolePermissionsValidationRouter.put(
    agentAccountAgencyRolePermissions.PUT_AGENTACCOUNTAGENCYROLEPERMISSION,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgentAccountAgencyRolePermissionValidator)
);
agentAccountAgencyRolePermissionsValidationRouter.patch(
    agentAccountAgencyRolePermissions.PATCH_AGENTACCOUNTAGENCYROLEPERMISSION,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgentAccountAgencyRolePermissionValidator)
);

export default agentAccountAgencyRolePermissionsValidationRouter;
