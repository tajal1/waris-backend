import { partnerAccountAgencyAgentAccountAgencyMemos } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyAgentAccountAgencyMemosRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountAgencyAgentAccountMemo/PartnerAccountAgencyAgentAccountAgencyMemosController');
partnerAccountAgencyAgentAccountAgencyMemosRouter.post(
    partnerAccountAgencyAgentAccountAgencyMemos.POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.createPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.put(
    partnerAccountAgencyAgentAccountAgencyMemos.PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.updatePartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.patch(
    partnerAccountAgencyAgentAccountAgencyMemos.PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.patchPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.get(
    partnerAccountAgencyAgentAccountAgencyMemos.GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMOS,
    controller.getPartnerAccountAgencyAgentAccountAgencyMemos
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.get(
    partnerAccountAgencyAgentAccountAgencyMemos.GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.getPartnerAccountAgencyAgentAccountAgencyMemo
);
partnerAccountAgencyAgentAccountAgencyMemosRouter.delete(
    partnerAccountAgencyAgentAccountAgencyMemos.DELETE_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    controller.deletePartnerAccountAgencyAgentAccountAgencyMemo
);

export default partnerAccountAgencyAgentAccountAgencyMemosRouter;
