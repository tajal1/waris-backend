import { partnerAccountProfileWorks } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountProfileWorksRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/PartnerAccountProfileWork/PartnerAccountProfileWorksController');
partnerAccountProfileWorksRouter.post(
    partnerAccountProfileWorks.POST_PARTNERACCOUNTPROFILEWORK,
    controller.createPartnerAccountProfileWork
);
partnerAccountProfileWorksRouter.put(
    partnerAccountProfileWorks.PUT_PARTNERACCOUNTPROFILEWORK,
    controller.updatePartnerAccountProfileWork
);
partnerAccountProfileWorksRouter.patch(
    partnerAccountProfileWorks.PATCH_PARTNERACCOUNTPROFILEWORK,
    controller.patchPartnerAccountProfileWork
);
partnerAccountProfileWorksRouter.get(
    partnerAccountProfileWorks.GET_PARTNERACCOUNTPROFILEWORKS,
    controller.getPartnerAccountProfileWorks
);
partnerAccountProfileWorksRouter.get(
    partnerAccountProfileWorks.GET_PARTNERACCOUNTPROFILEWORK,
    controller.getPartnerAccountProfileWork
);
partnerAccountProfileWorksRouter.delete(
    partnerAccountProfileWorks.DELETE_PARTNERACCOUNTPROFILEWORK,
    controller.deletePartnerAccountProfileWork
);

export default partnerAccountProfileWorksRouter;
