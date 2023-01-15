import { messageTemplates } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const messageTemplatesValidationRouter: IRouter = NodeServer.server().router();

import { postMessageTemplateValidator } from '../schemas/postMessageTemplate';
import { putMessageTemplateValidator } from '../schemas/putMessageTemplate';
import { patchMessageTemplateValidator } from '../schemas/patchMessageTemplate';

messageTemplatesValidationRouter.post(messageTemplates.POST_MESSAGETEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postMessageTemplateValidator)
);
messageTemplatesValidationRouter.put(messageTemplates.PUT_MESSAGETEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putMessageTemplateValidator)
);
messageTemplatesValidationRouter.patch(messageTemplates.PATCH_MESSAGETEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchMessageTemplateValidator)
);

export default messageTemplatesValidationRouter;
