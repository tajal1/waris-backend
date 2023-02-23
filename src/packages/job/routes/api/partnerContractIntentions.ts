import { partnerContractIntentions } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerContractIntentionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/PartnerContractIntentionsController');

partnerContractIntentionsRouter.get(
    partnerContractIntentions.GET_PARTNERCONTRACTINTENTION,
    controller.getPartnerContractIntention
);
partnerContractIntentionsRouter.put(
    partnerContractIntentions.PUT_PARTNERCONTRACTINTENTION,
    controller.updatePartnerContractIntention
);
partnerContractIntentionsRouter.post(
    partnerContractIntentions.POST_PARTNERCONTRACTINTENTION,
    controller.createPartnerContractIntention
);
partnerContractIntentionsRouter.patch(
    partnerContractIntentions.PATCH_PARTNERCONTRACTINTENTION,
    controller.patchPartnerContractIntention
);
partnerContractIntentionsRouter.delete(
    partnerContractIntentions.DELETE_PARTNERCONTRACTINTENTION,
    controller.deletePartnerContractIntention
);
partnerContractIntentionsRouter.get(
    partnerContractIntentions.GET_PARTNERCONTRACTINTENTIONS,
    controller.getPartnerContractIntentions
);

export default partnerContractIntentionsRouter;
