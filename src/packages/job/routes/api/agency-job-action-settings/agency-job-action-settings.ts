import { agencyJobActionSettings } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSetting/AgencyJobActionSettingsController');
agencyJobActionSettingsRouter.post(
    agencyJobActionSettings.POST_AGENCYJOBACTIONSETTING,
    controller.createAgencyJobActionSetting
);
agencyJobActionSettingsRouter.put(
    agencyJobActionSettings.PUT_AGENCYJOBACTIONSETTING,
    controller.updateAgencyJobActionSetting
);
agencyJobActionSettingsRouter.patch(
    agencyJobActionSettings.PATCH_AGENCYJOBACTIONSETTING,
    controller.patchAgencyJobActionSetting
);
agencyJobActionSettingsRouter.get(
    agencyJobActionSettings.GET_AGENCYJOBACTIONSETTINGS,
    controller.getAgencyJobActionSettings
);
agencyJobActionSettingsRouter.get(
    agencyJobActionSettings.GET_AGENCYJOBACTIONSETTING,
    controller.getAgencyJobActionSetting
);
agencyJobActionSettingsRouter.delete(
    agencyJobActionSettings.DELETE_AGENCYJOBACTIONSETTING,
    controller.deleteAgencyJobActionSetting
);

export default agencyJobActionSettingsRouter;
