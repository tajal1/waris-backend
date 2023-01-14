import { partnerAccountJobFavorites } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountJobFavoritesValidationRouter: IRouter = NodeServer.server().router();

import { postPartnerAccountJobFavoriteValidator } from '../../schemas/partnerAccountJobFavorite/postPartnerAccountJobFavorite';
import { putPartnerAccountJobFavoriteValidator } from '../../schemas/partnerAccountJobFavorite/putPartnerAccountJobFavorite';
import { patchPartnerAccountJobFavoriteValidator } from '../../schemas/partnerAccountJobFavorite/patchPartnerAccountJobFavorite';

partnerAccountJobFavoritesValidationRouter.post(
    partnerAccountJobFavorites.POST_PARTNERACCOUNTJOBFAVORITE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, postPartnerAccountJobFavoriteValidator)
);
partnerAccountJobFavoritesValidationRouter.put(
    partnerAccountJobFavorites.PUT_PARTNERACCOUNTJOBFAVORITE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, putPartnerAccountJobFavoriteValidator)
);
partnerAccountJobFavoritesValidationRouter.patch(
    partnerAccountJobFavorites.PATCH_PARTNERACCOUNTJOBFAVORITE,
    (req: any, res: any, next: any) => Validator.validate(req, res, next, patchPartnerAccountJobFavoriteValidator)
);

export default partnerAccountJobFavoritesValidationRouter;
