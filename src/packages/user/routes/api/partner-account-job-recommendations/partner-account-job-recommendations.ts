import { partnerAccountJobRecommendations } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountJobRecommendationsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/PartnerAccountJobRecommendation/PartnerAccountJobRecommendationsController');
partnerAccountJobRecommendationsRouter.post(
    partnerAccountJobRecommendations.POST_PARTNERACCOUNTJOBRECOMMENDATION,
    controller.createPartnerAccountJobRecommendation
);
partnerAccountJobRecommendationsRouter.put(
    partnerAccountJobRecommendations.PUT_PARTNERACCOUNTJOBRECOMMENDATION,
    controller.updatePartnerAccountJobRecommendation
);
partnerAccountJobRecommendationsRouter.patch(
    partnerAccountJobRecommendations.PATCH_PARTNERACCOUNTJOBRECOMMENDATION,
    controller.patchPartnerAccountJobRecommendation
);
partnerAccountJobRecommendationsRouter.get(
    partnerAccountJobRecommendations.GET_PARTNERACCOUNTJOBRECOMMENDATIONS,
    controller.getPartnerAccountJobRecommendations
);
partnerAccountJobRecommendationsRouter.get(
    partnerAccountJobRecommendations.GET_PARTNERACCOUNTJOBRECOMMENDATION,
    controller.getPartnerAccountJobRecommendation
);
partnerAccountJobRecommendationsRouter.delete(
    partnerAccountJobRecommendations.DELETE_PARTNERACCOUNTJOBRECOMMENDATION,
    controller.deletePartnerAccountJobRecommendation
);

export default partnerAccountJobRecommendationsRouter;
