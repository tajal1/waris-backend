import { templateAccessRoles } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const templateAccessRolesValidationRouter: IRouter = NodeServer.server().router();

import { postTemplateAccessRoleValidator } from '../schemas/postTemplateAccessRole';
import { putTemplateAccessRoleValidator } from '../schemas/putTemplateAccessRole';
import { patchTemplateAccessRoleValidator } from '../schemas/patchTemplateAccessRole';

templateAccessRolesValidationRouter.post(templateAccessRoles.POST_TEMPLATEACCESSROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postTemplateAccessRoleValidator)
);
templateAccessRolesValidationRouter.put(templateAccessRoles.PUT_TEMPLATEACCESSROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putTemplateAccessRoleValidator)
);
templateAccessRolesValidationRouter.patch(
    templateAccessRoles.PATCH_TEMPLATEACCESSROLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchTemplateAccessRoleValidator)
);

export default templateAccessRolesValidationRouter;
