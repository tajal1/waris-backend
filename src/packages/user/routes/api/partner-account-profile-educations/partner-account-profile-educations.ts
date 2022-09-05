import { partnerAccountProfileEducations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountProfileEducationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountProfileEducation/PartnerAccountProfileEducationsController');
partnerAccountProfileEducationsRouter.post(
    partnerAccountProfileEducations.POST_PARTNERACCOUNTPROFILEEDUCATION,
    controller.createPartnerAccountProfileEducation
);
partnerAccountProfileEducationsRouter.put(
    partnerAccountProfileEducations.PUT_PARTNERACCOUNTPROFILEEDUCATION,
    controller.updatePartnerAccountProfileEducation
);
partnerAccountProfileEducationsRouter.patch(
    partnerAccountProfileEducations.PATCH_PARTNERACCOUNTPROFILEEDUCATION,
    controller.patchPartnerAccountProfileEducation
);
partnerAccountProfileEducationsRouter.get(
    partnerAccountProfileEducations.GET_PARTNERACCOUNTPROFILEEDUCATIONS,
    controller.getPartnerAccountProfileEducations
);
partnerAccountProfileEducationsRouter.get(
    partnerAccountProfileEducations.GET_PARTNERACCOUNTPROFILEEDUCATION,
    controller.getPartnerAccountProfileEducation
);
partnerAccountProfileEducationsRouter.delete(
    partnerAccountProfileEducations.DELETE_PARTNERACCOUNTPROFILEEDUCATION,
    controller.deletePartnerAccountProfileEducation
);

export default partnerAccountProfileEducationsRouter;
