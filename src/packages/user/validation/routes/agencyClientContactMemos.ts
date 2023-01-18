import { agencyClientContactMemos } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientContactMemosValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyClientContactMemoValidator } from '../schemas/postAgencyClientContactMemo';
import { putAgencyClientContactMemoValidator } from '../schemas/putAgencyClientContactMemo';
import { patchAgencyClientContactMemoValidator } from '../schemas/patchAgencyClientContactMemo';

agencyClientContactMemosValidationRouter.post(
    agencyClientContactMemos.POST_AGENCYCLIENTCONTACTMEMO,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyClientContactMemoValidator)
);
agencyClientContactMemosValidationRouter.put(
    agencyClientContactMemos.PUT_AGENCYCLIENTCONTACTMEMO,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyClientContactMemoValidator)
);
agencyClientContactMemosValidationRouter.patch(
    agencyClientContactMemos.PATCH_AGENCYCLIENTCONTACTMEMO,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyClientContactMemoValidator)
);

export default agencyClientContactMemosValidationRouter;
