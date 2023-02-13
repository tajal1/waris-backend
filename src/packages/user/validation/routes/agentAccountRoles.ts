import { agentAccountRoles } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountRolesValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountRoleValidator } from '../schemas/postAgentAccountRole';
import { putAgentAccountRoleValidator } from '../schemas/putAgentAccountRole';
import { patchAgentAccountRoleValidator } from '../schemas/patchAgentAccountRole';

agentAccountRolesValidationRouter.post(agentAccountRoles.POST_AGENTACCOUNTROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgentAccountRoleValidator)
);
agentAccountRolesValidationRouter.put(agentAccountRoles.PUT_AGENTACCOUNTROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgentAccountRoleValidator)
);
agentAccountRolesValidationRouter.patch(agentAccountRoles.PATCH_AGENTACCOUNTROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgentAccountRoleValidator)
);

export default agentAccountRolesValidationRouter;
