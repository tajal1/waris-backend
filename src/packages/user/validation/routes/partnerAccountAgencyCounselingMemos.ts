import { partnerAccountAgencyCounselingMemos } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyCounselingMemosValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountAgencyCounselingMemoValidator } from '../schemas/postPartnerAccountAgencyCounselingMemo';
import { putPartnerAccountAgencyCounselingMemoValidator } from '../schemas/putPartnerAccountAgencyCounselingMemo';
import { patchPartnerAccountAgencyCounselingMemoValidator } from '../schemas/patchPartnerAccountAgencyCounselingMemo';

partnerAccountAgencyCounselingMemosValidationRouter.post(
    partnerAccountAgencyCounselingMemos.POST_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postPartnerAccountAgencyCounselingMemoValidator)
);
partnerAccountAgencyCounselingMemosValidationRouter.put(
    partnerAccountAgencyCounselingMemos.PUT_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putPartnerAccountAgencyCounselingMemoValidator)
);
partnerAccountAgencyCounselingMemosValidationRouter.patch(
    partnerAccountAgencyCounselingMemos.PATCH_PARTNERACCOUNTAGENCYCOUNSELINGMEMO,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchPartnerAccountAgencyCounselingMemoValidator)
);

export default partnerAccountAgencyCounselingMemosValidationRouter;
