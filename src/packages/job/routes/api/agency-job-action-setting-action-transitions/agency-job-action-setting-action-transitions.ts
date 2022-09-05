import { agencyJobActionSettingActionTransitions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingActionTransitionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSettingActionTransition/AgencyJobActionSettingActionTransitionsController');
agencyJobActionSettingActionTransitionsRouter.post(
    agencyJobActionSettingActionTransitions.POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.createAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.put(
    agencyJobActionSettingActionTransitions.PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.updateAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.patch(
    agencyJobActionSettingActionTransitions.PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.patchAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.get(
    agencyJobActionSettingActionTransitions.GET_AGENCYJOBACTIONSETTINGACTIONTRANSITIONS,
    controller.getAgencyJobActionSettingActionTransitions
);
agencyJobActionSettingActionTransitionsRouter.get(
    agencyJobActionSettingActionTransitions.GET_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.getAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.delete(
    agencyJobActionSettingActionTransitions.DELETE_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.deleteAgencyJobActionSettingActionTransition
);

export default agencyJobActionSettingActionTransitionsRouter;
