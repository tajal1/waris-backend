import { agencyCompanySettings } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyCompanySettingsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyCompanySetting/AgencyCompanySettingsController');

agencyCompanySettingsRouter.post(
    agencyCompanySettings.POST_AGENCYCOMPANYSETTING,
    controller.createAgencyCompanySetting
);
agencyCompanySettingsRouter.put(agencyCompanySettings.PUT_AGENCYCOMPANYSETTING, controller.updateAgencyCompanySetting);
agencyCompanySettingsRouter.patch(
    agencyCompanySettings.PATCH_AGENCYCOMPANYSETTING,
    controller.patchAgencyCompanySetting
);
agencyCompanySettingsRouter.get(agencyCompanySettings.GET_AGENCYCOMPANYSETTINGS, controller.getAgencyCompanySettings);
agencyCompanySettingsRouter.get(agencyCompanySettings.GET_AGENCYCOMPANYSETTING, controller.getAgencyCompanySetting);
agencyCompanySettingsRouter.delete(
    agencyCompanySettings.DELETE_AGENCYCOMPANYSETTING,
    controller.deleteAgencyCompanySetting
);

export default agencyCompanySettingsRouter;
