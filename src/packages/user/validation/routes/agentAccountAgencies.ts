import { agentAccountAgencies } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgenciesValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyValidator } from '../schemas/postAgentAccountAgency';
import { putAgentAccountAgencyValidator } from '../schemas/putAgentAccountAgency';
import { patchAgentAccountAgencyValidator } from '../schemas/patchAgentAccountAgency';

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
