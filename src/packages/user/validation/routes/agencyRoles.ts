import { agencyRoles } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyRolesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyRoleValidator } from '../schemas/postAgencyRole';
import { putAgencyRoleValidator } from '../schemas/putAgencyRole';
import { patchAgencyRoleValidator } from '../schemas/patchAgencyRole';

agencyRolesValidationRouter.post(agencyRoles.POST_AGENCYROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyRoleValidator)
);
agencyRolesValidationRouter.put(agencyRoles.PUT_AGENCYROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyRoleValidator)
);
agencyRolesValidationRouter.patch(agencyRoles.PATCH_AGENCYROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyRoleValidator)
);

export default agencyRolesValidationRouter;
