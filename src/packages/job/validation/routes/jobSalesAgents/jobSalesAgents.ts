import { jobSalesAgents } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const jobSalesAgentsValidationRouter: IRouter = NodeServer.server().router();

import { postJobSalesAgentValidator } from '../../schemas/jobSalesAgent/postJobSalesAgent';
import { putJobSalesAgentValidator } from '../../schemas/jobSalesAgent/putJobSalesAgent';
import { patchJobSalesAgentValidator } from '../../schemas/jobSalesAgent/patchJobSalesAgent';

jobSalesAgentsValidationRouter.post(jobSalesAgents.POST_JOBSALESAGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postJobSalesAgentValidator)
);
jobSalesAgentsValidationRouter.put(jobSalesAgents.PUT_JOBSALESAGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putJobSalesAgentValidator)
);
jobSalesAgentsValidationRouter.patch(jobSalesAgents.PATCH_JOBSALESAGENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchJobSalesAgentValidator)
);

export default jobSalesAgentsValidationRouter;
