import { agencyChangeLogs } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyChangeLogValidator } from '../../schemas/agencyChangeLog/postAgencyChangeLog';
import { putAgencyChangeLogValidator } from '../../schemas/agencyChangeLog/putAgencyChangeLog';
import { patchAgencyChangeLogValidator } from '../../schemas/agencyChangeLog/patchAgencyChangeLog';

agencyChangeLogsValidationRouter.post(agencyChangeLogs.POST_AGENCYCHANGELOG, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyChangeLogValidator)
);
agencyChangeLogsValidationRouter.put(agencyChangeLogs.PUT_AGENCYCHANGELOG, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyChangeLogValidator)
);
agencyChangeLogsValidationRouter.patch(agencyChangeLogs.PATCH_AGENCYCHANGELOG, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyChangeLogValidator)
);

export default agencyChangeLogsValidationRouter;
