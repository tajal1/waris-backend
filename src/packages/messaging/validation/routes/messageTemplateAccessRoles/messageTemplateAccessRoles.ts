import { messageTemplateAccessRoles } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const messageTemplateAccessRolesValidationRouter: IRouter = NodeServer.server().router();

import { postMessageTemplateAccessRoleValidator } from '../../schemas/messageTemplateAccessRole/postMessageTemplateAccessRole';
import { putMessageTemplateAccessRoleValidator } from '../../schemas/messageTemplateAccessRole/putMessageTemplateAccessRole';
import { patchMessageTemplateAccessRoleValidator } from '../../schemas/messageTemplateAccessRole/patchMessageTemplateAccessRole';

messageTemplateAccessRolesValidationRouter.post(
    messageTemplateAccessRoles.POST_MESSAGETEMPLATEACCESSROLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postMessageTemplateAccessRoleValidator)
);
messageTemplateAccessRolesValidationRouter.put(
    messageTemplateAccessRoles.PUT_MESSAGETEMPLATEACCESSROLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putMessageTemplateAccessRoleValidator)
);
messageTemplateAccessRolesValidationRouter.patch(
    messageTemplateAccessRoles.PATCH_MESSAGETEMPLATEACCESSROLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchMessageTemplateAccessRoleValidator)
);

export default messageTemplateAccessRolesValidationRouter;
