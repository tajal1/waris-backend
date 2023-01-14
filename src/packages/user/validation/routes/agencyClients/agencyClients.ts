import { agencyClients } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientsValidationRouter: IRouter = NodeServer.server().router();

import { postAgencyClientValidator } from '../../schemas/agencyClient/postAgencyClient';
import { putAgencyClientValidator } from '../../schemas/agencyClient/putAgencyClient';
import { patchAgencyClientValidator } from '../../schemas/agencyClient/patchAgencyClient';

agencyClientsValidationRouter.post(agencyClients.POST_AGENCYCLIENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postAgencyClientValidator)
);
agencyClientsValidationRouter.put(agencyClients.PUT_AGENCYCLIENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putAgencyClientValidator)
);
agencyClientsValidationRouter.patch(agencyClients.PATCH_AGENCYCLIENT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchAgencyClientValidator)
);

export default agencyClientsValidationRouter;
