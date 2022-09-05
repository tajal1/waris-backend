import { jobActionSettingPermissionAgencyRoles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const jobActionSettingPermissionAgencyRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/jobActionSettingPermissionAgencyRole/JobActionSettingPermissionAgencyRolesController');
jobActionSettingPermissionAgencyRolesRouter.post(
    jobActionSettingPermissionAgencyRoles.POST_JOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.createJobActionSettingPermissionAgencyRole
);
jobActionSettingPermissionAgencyRolesRouter.put(
    jobActionSettingPermissionAgencyRoles.PUT_JOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.updateJobActionSettingPermissionAgencyRole
);
jobActionSettingPermissionAgencyRolesRouter.patch(
    jobActionSettingPermissionAgencyRoles.PATCH_JOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.patchJobActionSettingPermissionAgencyRole
);
jobActionSettingPermissionAgencyRolesRouter.get(
    jobActionSettingPermissionAgencyRoles.GET_JOBACTIONSETTINGPERMISSIONAGENCYROLES,
    controller.getJobActionSettingPermissionAgencyRoles
);
jobActionSettingPermissionAgencyRolesRouter.get(
    jobActionSettingPermissionAgencyRoles.GET_JOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.getJobActionSettingPermissionAgencyRole
);
jobActionSettingPermissionAgencyRolesRouter.delete(
    jobActionSettingPermissionAgencyRoles.DELETE_JOBACTIONSETTINGPERMISSIONAGENCYROLE,
    controller.deleteJobActionSettingPermissionAgencyRole
);

export default jobActionSettingPermissionAgencyRolesRouter;
