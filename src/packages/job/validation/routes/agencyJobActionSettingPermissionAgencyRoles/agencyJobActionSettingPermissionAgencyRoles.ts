import { agencyJobActionSettingPermissionAgencyRoles } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingPermissionAgencyRolesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobActionSettingPermissionAgencyRoleValidator } from '../../schemas/agencyJobActionSettingPermissionAgencyRole/postAgencyJobActionSettingPermissionAgencyRole';
import { putAgencyJobActionSettingPermissionAgencyRoleValidator } from '../../schemas/agencyJobActionSettingPermissionAgencyRole/putAgencyJobActionSettingPermissionAgencyRole';
import { patchAgencyJobActionSettingPermissionAgencyRoleValidator } from '../../schemas/agencyJobActionSettingPermissionAgencyRole/patchAgencyJobActionSettingPermissionAgencyRole';

agencyJobActionSettingPermissionAgencyRolesValidationRouter.post(
    agencyJobActionSettingPermissionAgencyRoles.POST_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postAgencyJobActionSettingPermissionAgencyRoleValidator)
);
agencyJobActionSettingPermissionAgencyRolesValidationRouter.put(
    agencyJobActionSettingPermissionAgencyRoles.PUT_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putAgencyJobActionSettingPermissionAgencyRoleValidator)
);
agencyJobActionSettingPermissionAgencyRolesValidationRouter.patch(
    agencyJobActionSettingPermissionAgencyRoles.PATCH_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgencyJobActionSettingPermissionAgencyRoleValidator)
);

export default agencyJobActionSettingPermissionAgencyRolesValidationRouter;
