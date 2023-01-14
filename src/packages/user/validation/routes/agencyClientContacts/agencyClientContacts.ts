import { agencyClientContacts } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientContactsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyClientContactValidator } from '../../schemas/agencyClientContact/postAgencyClientContact';
import { putAgencyClientContactValidator } from '../../schemas/agencyClientContact/putAgencyClientContact';
import { patchAgencyClientContactValidator } from '../../schemas/agencyClientContact/patchAgencyClientContact';

agencyClientContactsValidationRouter.post(
    agencyClientContacts.POST_AGENCYCLIENTCONTACT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyClientContactValidator)
);
agencyClientContactsValidationRouter.put(
    agencyClientContacts.PUT_AGENCYCLIENTCONTACT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyClientContactValidator)
);
agencyClientContactsValidationRouter.patch(
    agencyClientContacts.PATCH_AGENCYCLIENTCONTACT,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyClientContactValidator)
);

export default agencyClientContactsValidationRouter;
