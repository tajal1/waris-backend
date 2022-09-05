import { jobContractTypes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobContractTypesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobContractType/JobContractTypesController');
jobContractTypesRouter.post(jobContractTypes.POST_JOBCONTRACTTYPE, controller.createJobContractType);
jobContractTypesRouter.put(jobContractTypes.PUT_JOBCONTRACTTYPE, controller.updateJobContractType);
jobContractTypesRouter.patch(jobContractTypes.PATCH_JOBCONTRACTTYPE, controller.patchJobContractType);
jobContractTypesRouter.get(jobContractTypes.GET_JOBCONTRACTTYPES, controller.getJobContractTypes);
jobContractTypesRouter.get(jobContractTypes.GET_JOBCONTRACTTYPE, controller.getJobContractType);
jobContractTypesRouter.delete(jobContractTypes.DELETE_JOBCONTRACTTYPE, controller.deleteJobContractType);

export default jobContractTypesRouter;
