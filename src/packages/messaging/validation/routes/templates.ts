import { templates } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const templatesValidationRouter: IRouter = NodeServer.server().router();

import { postTemplateValidator } from '../schemas/postTemplate';
import { putTemplateValidator } from '../schemas/putTemplate';
import { patchTemplateValidator } from '../schemas/patchTemplate';

templatesValidationRouter.post(templates.POST_TEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postTemplateValidator)
);
templatesValidationRouter.put(templates.PUT_TEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putTemplateValidator)
);
templatesValidationRouter.patch(templates.PATCH_TEMPLATE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchTemplateValidator)
);

export default templatesValidationRouter;
