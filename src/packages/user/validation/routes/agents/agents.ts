import { agents } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentValidator } from '../../schemas/agent/postAgent';
import { putAgentValidator } from '../../schemas/agent/putAgent';
import { patchAgentValidator } from '../../schemas/agent/patchAgent';

agentsValidationRouter.post(agents.POST_AGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgentValidator)
);
agentsValidationRouter.put(agents.PUT_AGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgentValidator)
);
agentsValidationRouter.patch(agents.PATCH_AGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgentValidator)
);

export default agentsValidationRouter;
