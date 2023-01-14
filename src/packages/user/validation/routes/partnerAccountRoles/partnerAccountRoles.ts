import { partnerAccountRoles } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountRolesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountRoleValidator } from '../../schemas/partnerAccountRole/postPartnerAccountRole';
import { putPartnerAccountRoleValidator } from '../../schemas/partnerAccountRole/putPartnerAccountRole';
import { patchPartnerAccountRoleValidator } from '../../schemas/partnerAccountRole/patchPartnerAccountRole';

partnerAccountRolesValidationRouter.post(partnerAccountRoles.POST_PARTNERACCOUNTROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPartnerAccountRoleValidator)
);
partnerAccountRolesValidationRouter.put(partnerAccountRoles.PUT_PARTNERACCOUNTROLE, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPartnerAccountRoleValidator)
);
partnerAccountRolesValidationRouter.patch(
    partnerAccountRoles.PATCH_PARTNERACCOUNTROLE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountRoleValidator)
);

export default partnerAccountRolesValidationRouter;
