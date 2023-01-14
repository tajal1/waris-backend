import { agencyChangeLogDetails } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogDetailsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyChangeLogDetailValidator } from '../../schemas/agencyChangeLogDetail/postAgencyChangeLogDetail';
import { putAgencyChangeLogDetailValidator } from '../../schemas/agencyChangeLogDetail/putAgencyChangeLogDetail';
import { patchAgencyChangeLogDetailValidator } from '../../schemas/agencyChangeLogDetail/patchAgencyChangeLogDetail';

agencyChangeLogDetailsValidationRouter.post(
    agencyChangeLogDetails.POST_AGENCYCHANGELOGDETAIL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgencyChangeLogDetailValidator)
);
agencyChangeLogDetailsValidationRouter.put(
    agencyChangeLogDetails.PUT_AGENCYCHANGELOGDETAIL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgencyChangeLogDetailValidator)
);
agencyChangeLogDetailsValidationRouter.patch(
    agencyChangeLogDetails.PATCH_AGENCYCHANGELOGDETAIL,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgencyChangeLogDetailValidator)
);

export default agencyChangeLogDetailsValidationRouter;
