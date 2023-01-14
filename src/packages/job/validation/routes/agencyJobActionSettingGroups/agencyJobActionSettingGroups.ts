import { agencyJobActionSettingGroups } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingGroupsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobActionSettingGroupValidator } from '../../schemas/agencyJobActionSettingGroup/postAgencyJobActionSettingGroup';
import { putAgencyJobActionSettingGroupValidator } from '../../schemas/agencyJobActionSettingGroup/putAgencyJobActionSettingGroup';
import { patchAgencyJobActionSettingGroupValidator } from '../../schemas/agencyJobActionSettingGroup/patchAgencyJobActionSettingGroup';

agencyJobActionSettingGroupsValidationRouter.post(
    agencyJobActionSettingGroups.POST_AGENCYJOBACTIONSETTINGGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyJobActionSettingGroupValidator)
);
agencyJobActionSettingGroupsValidationRouter.put(
    agencyJobActionSettingGroups.PUT_AGENCYJOBACTIONSETTINGGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyJobActionSettingGroupValidator)
);
agencyJobActionSettingGroupsValidationRouter.patch(
    agencyJobActionSettingGroups.PATCH_AGENCYJOBACTIONSETTINGGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyJobActionSettingGroupValidator)
);

export default agencyJobActionSettingGroupsValidationRouter;
