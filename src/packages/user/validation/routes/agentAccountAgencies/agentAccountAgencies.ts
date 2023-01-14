import { agentAccountAgencies } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgenciesValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyValidator } from '../../schemas/agentAccountAgency/postAgentAccountAgency';
import { putAgentAccountAgencyValidator } from '../../schemas/agentAccountAgency/putAgentAccountAgency';
import { patchAgentAccountAgencyValidator } from '../../schemas/agentAccountAgency/patchAgentAccountAgency';

agentAccountAgenciesValidationRouter.post(
    agentAccountAgencies.POST_AGENTACCOUNTAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgentAccountAgencyValidator)
);
agentAccountAgenciesValidationRouter.put(agentAccountAgencies.PUT_AGENTACCOUNTAGENCY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgentAccountAgencyValidator)
);
agentAccountAgenciesValidationRouter.patch(
    agentAccountAgencies.PATCH_AGENTACCOUNTAGENCY,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgentAccountAgencyValidator)
);

export default agentAccountAgenciesValidationRouter;
