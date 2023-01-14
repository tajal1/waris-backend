import { agencies } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agenciesValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyValidator } from '../../schemas/agency/postAgency';
import { putAgencyValidator } from '../../schemas/agency/putAgency';
import { patchAgencyValidator } from '../../schemas/agency/patchAgency';

agenciesValidationRouter.post(agencies.POST_AGENCY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyValidator)
);
agenciesValidationRouter.put(agencies.PUT_AGENCY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyValidator)
);
agenciesValidationRouter.patch(agencies.PATCH_AGENCY, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyValidator)
);

export default agenciesValidationRouter;
