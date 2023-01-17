import { agencyChangeLogDetailAttributes } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogDetailAttributesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyChangeLogDetailAttributeValidator } from '../schemas/postAgencyChangeLogDetailAttribute';
import { putAgencyChangeLogDetailAttributeValidator } from '../schemas/putAgencyChangeLogDetailAttribute';
import { patchAgencyChangeLogDetailAttributeValidator } from '../schemas/patchAgencyChangeLogDetailAttribute';

agencyChangeLogDetailAttributesValidationRouter.post(
    agencyChangeLogDetailAttributes.POST_AGENCYCHANGELOGDETAILATTRIBUTE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyChangeLogDetailAttributeValidator)
);
agencyChangeLogDetailAttributesValidationRouter.put(
    agencyChangeLogDetailAttributes.PUT_AGENCYCHANGELOGDETAILATTRIBUTE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyChangeLogDetailAttributeValidator)
);
agencyChangeLogDetailAttributesValidationRouter.patch(
    agencyChangeLogDetailAttributes.PATCH_AGENCYCHANGELOGDETAILATTRIBUTE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyChangeLogDetailAttributeValidator)
);

export default agencyChangeLogDetailAttributesValidationRouter;
