import { agentAccountProfiles } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfilesValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountProfileValidator } from '../../schemas/agentAccountProfile/postAgentAccountProfile';
import { putAgentAccountProfileValidator } from '../../schemas/agentAccountProfile/putAgentAccountProfile';
import { patchAgentAccountProfileValidator } from '../../schemas/agentAccountProfile/patchAgentAccountProfile';

agentAccountProfilesValidationRouter.post(
    agentAccountProfiles.POST_AGENTACCOUNTPROFILE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgentAccountProfileValidator)
);
agentAccountProfilesValidationRouter.put(
    agentAccountProfiles.PUT_AGENTACCOUNTPROFILE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgentAccountProfileValidator)
);
agentAccountProfilesValidationRouter.patch(
    agentAccountProfiles.PATCH_AGENTACCOUNTPROFILE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgentAccountProfileValidator)
);

export default agentAccountProfilesValidationRouter;
