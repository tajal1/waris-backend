import { partnerAccountJobs } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountJobsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountJob/PartnerAccountJobsController');

partnerAccountJobsRouter.get(partnerAccountJobs.GET_PARTNERACCOUNTJOB, controller.getPartnerAccountJob);
partnerAccountJobsRouter.put(partnerAccountJobs.PUT_PARTNERACCOUNTJOB, controller.updatePartnerAccountJob);
partnerAccountJobsRouter.post(partnerAccountJobs.POST_PARTNERACCOUNTJOB, controller.createPartnerAccountJob);
partnerAccountJobsRouter.patch(partnerAccountJobs.PATCH_PARTNERACCOUNTJOB, controller.patchPartnerAccountJob);
partnerAccountJobsRouter.delete(partnerAccountJobs.DELETE_PARTNERACCOUNTJOB, controller.deletePartnerAccountJob);
partnerAccountJobsRouter.get(partnerAccountJobs.GET_PARTNERACCOUNTJOBS, controller.getPartnerAccountJobs);

export default partnerAccountJobsRouter;
