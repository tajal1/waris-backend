import { agencyJobActionSettings } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobActionSettingValidator } from '../../schemas/agencyJobActionSetting/postAgencyJobActionSetting';
import { putAgencyJobActionSettingValidator } from '../../schemas/agencyJobActionSetting/putAgencyJobActionSetting';
import { patchAgencyJobActionSettingValidator } from '../../schemas/agencyJobActionSetting/patchAgencyJobActionSetting';

agencyJobActionSettingsValidationRouter.post(
    agencyJobActionSettings.POST_AGENCYJOBACTIONSETTING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyJobActionSettingValidator)
);
agencyJobActionSettingsValidationRouter.put(
    agencyJobActionSettings.PUT_AGENCYJOBACTIONSETTING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyJobActionSettingValidator)
);
agencyJobActionSettingsValidationRouter.patch(
    agencyJobActionSettings.PATCH_AGENCYJOBACTIONSETTING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyJobActionSettingValidator)
);

export default agencyJobActionSettingsValidationRouter;
