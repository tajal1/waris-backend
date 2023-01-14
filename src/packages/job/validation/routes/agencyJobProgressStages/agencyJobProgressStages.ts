import { agencyJobProgressStages } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyJobProgressStagesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyJobProgressStageValidator } from '../../schemas/agencyJobProgressStage/postAgencyJobProgressStage';
import { putAgencyJobProgressStageValidator } from '../../schemas/agencyJobProgressStage/putAgencyJobProgressStage';
import { patchAgencyJobProgressStageValidator } from '../../schemas/agencyJobProgressStage/patchAgencyJobProgressStage';

agencyJobProgressStagesValidationRouter.post(
    agencyJobProgressStages.POST_AGENCYJOBPROGRESSSTAGE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyJobProgressStageValidator)
);
agencyJobProgressStagesValidationRouter.put(
    agencyJobProgressStages.PUT_AGENCYJOBPROGRESSSTAGE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyJobProgressStageValidator)
);
agencyJobProgressStagesValidationRouter.patch(
    agencyJobProgressStages.PATCH_AGENCYJOBPROGRESSSTAGE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyJobProgressStageValidator)
);

export default agencyJobProgressStagesValidationRouter;
