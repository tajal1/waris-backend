import { jobs } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const jobsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/job/JobsController');

jobsRouter.post(jobs.POST_JOB, controller.createJob);
jobsRouter.put(jobs.PUT_JOB, controller.updateJob);
jobsRouter.patch(jobs.PATCH_JOB, controller.patchJob);
jobsRouter.get(jobs.GET_JOBS, controller.getJobs);
jobsRouter.get(jobs.GET_JOB, controller.getJob);
jobsRouter.delete(jobs.DELETE_JOB, controller.deleteJob);

export default jobsRouter;
