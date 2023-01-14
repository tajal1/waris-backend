import { agentAccountProfileSharings } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountProfileSharingsValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountProfileSharingValidator } from '../../schemas/agentAccountProfileSharing/postAgentAccountProfileSharing';
import { putAgentAccountProfileSharingValidator } from '../../schemas/agentAccountProfileSharing/putAgentAccountProfileSharing';
import { patchAgentAccountProfileSharingValidator } from '../../schemas/agentAccountProfileSharing/patchAgentAccountProfileSharing';

agentAccountProfileSharingsValidationRouter.post(
    agentAccountProfileSharings.POST_AGENTACCOUNTPROFILESHARING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postAgentAccountProfileSharingValidator)
);
agentAccountProfileSharingsValidationRouter.put(
    agentAccountProfileSharings.PUT_AGENTACCOUNTPROFILESHARING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putAgentAccountProfileSharingValidator)
);
agentAccountProfileSharingsValidationRouter.patch(
    agentAccountProfileSharings.PATCH_AGENTACCOUNTPROFILESHARING,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchAgentAccountProfileSharingValidator)
);

export default agentAccountProfileSharingsValidationRouter;
