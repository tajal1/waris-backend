import { partnerAccountAgencyAgentAccountAgencyMemos } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyAgentAccountAgencyMemosValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../../schemas/partnerAccountAgencyAgentAccountAgencyMemo/postPartnerAccountAgencyAgentAccountAgencyMemo';
import { putPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../../schemas/partnerAccountAgencyAgentAccountAgencyMemo/putPartnerAccountAgencyAgentAccountAgencyMemo';
import { patchPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../../schemas/partnerAccountAgencyAgentAccountAgencyMemo/patchPartnerAccountAgencyAgentAccountAgencyMemo';

partnerAccountAgencyAgentAccountAgencyMemosValidationRouter.post(
    partnerAccountAgencyAgentAccountAgencyMemos.POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postPartnerAccountAgencyAgentAccountAgencyMemoValidator)
);
partnerAccountAgencyAgentAccountAgencyMemosValidationRouter.put(
    partnerAccountAgencyAgentAccountAgencyMemos.PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putPartnerAccountAgencyAgentAccountAgencyMemoValidator)
);
partnerAccountAgencyAgentAccountAgencyMemosValidationRouter.patch(
    partnerAccountAgencyAgentAccountAgencyMemos.PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchPartnerAccountAgencyAgentAccountAgencyMemoValidator)
);

export default partnerAccountAgencyAgentAccountAgencyMemosValidationRouter;
