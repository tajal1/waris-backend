import { agencyClientMemos } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientMemosValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyClientMemoValidator } from '../../schemas/agencyClientMemo/postAgencyClientMemo';
import { putAgencyClientMemoValidator } from '../../schemas/agencyClientMemo/putAgencyClientMemo';
import { patchAgencyClientMemoValidator } from '../../schemas/agencyClientMemo/patchAgencyClientMemo';

agencyClientMemosValidationRouter.post(agencyClientMemos.POST_AGENCYCLIENTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyClientMemoValidator)
);
agencyClientMemosValidationRouter.put(agencyClientMemos.PUT_AGENCYCLIENTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyClientMemoValidator)
);
agencyClientMemosValidationRouter.patch(agencyClientMemos.PATCH_AGENCYCLIENTMEMO, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyClientMemoValidator)
);

export default agencyClientMemosValidationRouter;
