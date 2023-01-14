import { agentAccountAgencyPartnerAccountAgencyFavorites } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter: IRouter = NodeServer.server().router();

import { postAgentAccountAgencyPartnerAccountAgencyFavoriteValidator } from '../../schemas/agentAccountAgencyPartnerAccountAgencyFavorite/postAgentAccountAgencyPartnerAccountAgencyFavorite';
import { putAgentAccountAgencyPartnerAccountAgencyFavoriteValidator } from '../../schemas/agentAccountAgencyPartnerAccountAgencyFavorite/putAgentAccountAgencyPartnerAccountAgencyFavorite';
import { patchAgentAccountAgencyPartnerAccountAgencyFavoriteValidator } from '../../schemas/agentAccountAgencyPartnerAccountAgencyFavorite/patchAgentAccountAgencyPartnerAccountAgencyFavorite';

agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter.post(
    agentAccountAgencyPartnerAccountAgencyFavorites.POST_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, postAgentAccountAgencyPartnerAccountAgencyFavoriteValidator)
);
agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter.put(
    agentAccountAgencyPartnerAccountAgencyFavorites.PUT_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, putAgentAccountAgencyPartnerAccountAgencyFavoriteValidator)
);
agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter.patch(
    agentAccountAgencyPartnerAccountAgencyFavorites.PATCH_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE,
    (req: any, res: any, next: any) =>
        Validator.validate(req, res, next, patchAgentAccountAgencyPartnerAccountAgencyFavoriteValidator)
);

export default agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter;
