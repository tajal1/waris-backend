import { agentAccounts } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountValidator } from '../../schemas/agentAccount/postAgentAccount';
import { putAgentAccountValidator } from '../../schemas/agentAccount/putAgentAccount';
import { patchAgentAccountValidator } from '../../schemas/agentAccount/patchAgentAccount';

agentAccountsValidationRouter.post(agentAccounts.POST_AGENTACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgentAccountValidator)
);
agentAccountsValidationRouter.put(agentAccounts.PUT_AGENTACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgentAccountValidator)
);
agentAccountsValidationRouter.patch(agentAccounts.PATCH_AGENTACCOUNT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgentAccountValidator)
);

export default agentAccountsValidationRouter;
