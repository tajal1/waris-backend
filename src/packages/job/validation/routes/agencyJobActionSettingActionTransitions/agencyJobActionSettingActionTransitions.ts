import { agencyJobActionSettingActionTransitions } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobActionSettingActionTransitionsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobActionSettingActionTransitionValidator } from '../../schemas/agencyJobActionSettingActionTransition/postAgencyJobActionSettingActionTransition';
import { putAgencyJobActionSettingActionTransitionValidator } from '../../schemas/agencyJobActionSettingActionTransition/putAgencyJobActionSettingActionTransition';
import { patchAgencyJobActionSettingActionTransitionValidator } from '../../schemas/agencyJobActionSettingActionTransition/patchAgencyJobActionSettingActionTransition';

agencyJobActionSettingActionTransitionsValidationRouter.post(
    agencyJobActionSettingActionTransitions.POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postAgencyJobActionSettingActionTransitionValidator)
);
agencyJobActionSettingActionTransitionsValidationRouter.put(
    agencyJobActionSettingActionTransitions.PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putAgencyJobActionSettingActionTransitionValidator)
);
agencyJobActionSettingActionTransitionsValidationRouter.patch(
    agencyJobActionSettingActionTransitions.PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgencyJobActionSettingActionTransitionValidator)
);

export default agencyJobActionSettingActionTransitionsValidationRouter;
