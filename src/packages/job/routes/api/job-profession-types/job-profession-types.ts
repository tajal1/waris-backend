import { jobProfessionTypes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobProfessionTypesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobProfessionType/JobProfessionTypesController');
jobProfessionTypesRouter.post(jobProfessionTypes.POST_JOBPROFESSIONTYPE, controller.createJobProfessionType);
jobProfessionTypesRouter.put(jobProfessionTypes.PUT_JOBPROFESSIONTYPE, controller.updateJobProfessionType);
jobProfessionTypesRouter.patch(jobProfessionTypes.PATCH_JOBPROFESSIONTYPE, controller.patchJobProfessionType);
jobProfessionTypesRouter.get(jobProfessionTypes.GET_JOBPROFESSIONTYPES, controller.getJobProfessionTypes);
jobProfessionTypesRouter.get(jobProfessionTypes.GET_JOBPROFESSIONTYPE, controller.getJobProfessionType);
jobProfessionTypesRouter.delete(jobProfessionTypes.DELETE_JOBPROFESSIONTYPE, controller.deleteJobProfessionType);

export default jobProfessionTypesRouter;
