import { jobSalesAgents } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobSalesAgentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobSalesAgent/JobSalesAgentsController');
jobSalesAgentsRouter.post(jobSalesAgents.POST_JOBSALESAGENT, controller.createJobSalesAgent);
jobSalesAgentsRouter.put(jobSalesAgents.PUT_JOBSALESAGENT, controller.updateJobSalesAgent);
jobSalesAgentsRouter.patch(jobSalesAgents.PATCH_JOBSALESAGENT, controller.patchJobSalesAgent);
jobSalesAgentsRouter.get(jobSalesAgents.GET_JOBSALESAGENTS, controller.getJobSalesAgents);
jobSalesAgentsRouter.get(jobSalesAgents.GET_JOBSALESAGENT, controller.getJobSalesAgent);
jobSalesAgentsRouter.delete(jobSalesAgents.DELETE_JOBSALESAGENT, controller.deleteJobSalesAgent);

export default jobSalesAgentsRouter;
