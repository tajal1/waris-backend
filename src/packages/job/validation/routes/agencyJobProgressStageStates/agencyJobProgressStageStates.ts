import { agencyJobProgressStageStates } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobProgressStageStatesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobProgressStageStateValidator } from '../../schemas/agencyJobProgressStageState/postAgencyJobProgressStageState';
import { putAgencyJobProgressStageStateValidator } from '../../schemas/agencyJobProgressStageState/putAgencyJobProgressStageState';
import { patchAgencyJobProgressStageStateValidator } from '../../schemas/agencyJobProgressStageState/patchAgencyJobProgressStageState';

agencyJobProgressStageStatesValidationRouter.post(
    agencyJobProgressStageStates.POST_AGENCYJOBPROGRESSSTAGESTATE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyJobProgressStageStateValidator)
);
agencyJobProgressStageStatesValidationRouter.put(
    agencyJobProgressStageStates.PUT_AGENCYJOBPROGRESSSTAGESTATE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyJobProgressStageStateValidator)
);
agencyJobProgressStageStatesValidationRouter.patch(
    agencyJobProgressStageStates.PATCH_AGENCYJOBPROGRESSSTAGESTATE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyJobProgressStageStateValidator)
);

export default agencyJobProgressStageStatesValidationRouter;
