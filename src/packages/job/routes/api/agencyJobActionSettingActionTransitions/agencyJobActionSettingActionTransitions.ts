import { agencyJobActionSettingActionTransitions } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingActionTransitionsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSettingActionTransition/AgencyJobActionSettingActionTransitionsController');

agencyJobActionSettingActionTransitionsRouter.get(
    agencyJobActionSettingActionTransitions.GET_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.getAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.put(
    agencyJobActionSettingActionTransitions.PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.updateAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.post(
    agencyJobActionSettingActionTransitions.POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.createAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.patch(
    agencyJobActionSettingActionTransitions.PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.patchAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.delete(
    agencyJobActionSettingActionTransitions.DELETE_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    controller.deleteAgencyJobActionSettingActionTransition
);
agencyJobActionSettingActionTransitionsRouter.get(
    agencyJobActionSettingActionTransitions.GET_AGENCYJOBACTIONSETTINGACTIONTRANSITIONS,
    controller.getAgencyJobActionSettingActionTransitions
);

export default agencyJobActionSettingActionTransitionsRouter;
