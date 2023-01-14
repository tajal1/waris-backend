import { agencyJobActionSettingPermissionAgencyRoles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingPermissionAgencyRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyJobActionSettingPermissionAgencyRole/AgencyJobActionSettingPermissionAgencyRolesController');

agencyJobActionSettingPermissionAgencyRolesRouter.get(
    agencyJobActionSettingPermissionAgencyRoles.GET_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.getAgencyJobActionSettingPermissionAgencyRole
);
agencyJobActionSettingPermissionAgencyRolesRouter.put(
    agencyJobActionSettingPermissionAgencyRoles.PUT_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.updateAgencyJobActionSettingPermissionAgencyRole
);
agencyJobActionSettingPermissionAgencyRolesRouter.post(
    agencyJobActionSettingPermissionAgencyRoles.POST_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.createAgencyJobActionSettingPermissionAgencyRole
);
agencyJobActionSettingPermissionAgencyRolesRouter.patch(
    agencyJobActionSettingPermissionAgencyRoles.PATCH_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.patchAgencyJobActionSettingPermissionAgencyRole
);
agencyJobActionSettingPermissionAgencyRolesRouter.delete(
    agencyJobActionSettingPermissionAgencyRoles.DELETE_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.deleteAgencyJobActionSettingPermissionAgencyRole
);
agencyJobActionSettingPermissionAgencyRolesRouter.get(
    agencyJobActionSettingPermissionAgencyRoles.GET_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLES,
    controller.getAgencyJobActionSettingPermissionAgencyRoles
);

export default agencyJobActionSettingPermissionAgencyRolesRouter;
