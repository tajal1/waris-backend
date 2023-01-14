import { agencyJobActionSettings } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSetting/AgencyJobActionSettingsController');

agencyJobActionSettingsRouter.get(
    agencyJobActionSettings.GET_AGENCYJOBACTIONSETTING,
    controller.getAgencyJobActionSetting
);
agencyJobActionSettingsRouter.put(
    agencyJobActionSettings.PUT_AGENCYJOBACTIONSETTING,
    controller.updateAgencyJobActionSetting
);
agencyJobActionSettingsRouter.post(
    agencyJobActionSettings.POST_AGENCYJOBACTIONSETTING,
    controller.createAgencyJobActionSetting
);
agencyJobActionSettingsRouter.patch(
    agencyJobActionSettings.PATCH_AGENCYJOBACTIONSETTING,
    controller.patchAgencyJobActionSetting
);
agencyJobActionSettingsRouter.delete(
    agencyJobActionSettings.DELETE_AGENCYJOBACTIONSETTING,
    controller.deleteAgencyJobActionSetting
);
agencyJobActionSettingsRouter.get(
    agencyJobActionSettings.GET_AGENCYJOBACTIONSETTINGS,
    controller.getAgencyJobActionSettings
);

export default agencyJobActionSettingsRouter;
