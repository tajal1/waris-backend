import { messageRecipientGroups } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const messageRecipientGroupsValidationRouter: IRouter = NodeServer.server().router();

import { postMessageRecipientGroupValidator } from '../schemas/postMessageRecipientGroup';
import { putMessageRecipientGroupValidator } from '../schemas/putMessageRecipientGroup';
import { patchMessageRecipientGroupValidator } from '../schemas/patchMessageRecipientGroup';

messageRecipientGroupsValidationRouter.post(
    messageRecipientGroups.POST_MESSAGERECIPIENTGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postMessageRecipientGroupValidator)
);
messageRecipientGroupsValidationRouter.put(
    messageRecipientGroups.PUT_MESSAGERECIPIENTGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putMessageRecipientGroupValidator)
);
messageRecipientGroupsValidationRouter.patch(
    messageRecipientGroups.PATCH_MESSAGERECIPIENTGROUP,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchMessageRecipientGroupValidator)
);

export default messageRecipientGroupsValidationRouter;
