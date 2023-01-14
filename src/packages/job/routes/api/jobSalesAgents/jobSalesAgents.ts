import { jobSalesAgents } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobSalesAgentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobSalesAgent/JobSalesAgentsController');

jobSalesAgentsRouter.get(jobSalesAgents.GET_JOBSALESAGENT, controller.getJobSalesAgent);
jobSalesAgentsRouter.put(jobSalesAgents.PUT_JOBSALESAGENT, controller.updateJobSalesAgent);
jobSalesAgentsRouter.post(jobSalesAgents.POST_JOBSALESAGENT, controller.createJobSalesAgent);
jobSalesAgentsRouter.patch(jobSalesAgents.PATCH_JOBSALESAGENT, controller.patchJobSalesAgent);
jobSalesAgentsRouter.delete(jobSalesAgents.DELETE_JOBSALESAGENT, controller.deleteJobSalesAgent);
jobSalesAgentsRouter.get(jobSalesAgents.GET_JOBSALESAGENTS, controller.getJobSalesAgents);

export default jobSalesAgentsRouter;
