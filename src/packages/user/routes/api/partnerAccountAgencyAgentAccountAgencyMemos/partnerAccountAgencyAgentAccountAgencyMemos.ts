import { partnerAccountAgencyAgentAccountAgencyMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyAgentAccountAgencyMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountAgencyAgentAccountAgencyMemo/PartnerAccountAgencyAgentAccountAgencyMemosController');

partnerAccountAgencyAgentAccountAgencyMemosRouter.get(
    partnerAccountAgencyAgentAccountAgencyMemos.GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.getPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.put(
    partnerAccountAgencyAgentAccountAgencyMemos.PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.updatePartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.post(
    partnerAccountAgencyAgentAccountAgencyMemos.POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.createPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.patch(
    partnerAccountAgencyAgentAccountAgencyMemos.PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.patchPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.delete(
    partnerAccountAgencyAgentAccountAgencyMemos.DELETE_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.deletePartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.get(
    partnerAccountAgencyAgentAccountAgencyMemos.GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMOS,
    controller.getPartnerAccountAgencyAgentAccountAgencyMemos
);

export default partnerAccountAgencyAgentAccountAgencyMemosRouter;
