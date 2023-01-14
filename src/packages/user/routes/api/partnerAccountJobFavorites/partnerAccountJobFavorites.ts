import { partnerAccountJobFavorites } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountJobFavoritesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountJobFavorite/PartnerAccountJobFavoritesController');

partnerAccountJobFavoritesRouter.get(
    partnerAccountJobFavorites.GET_PARTNERACCOUNTJOBFAVORITE,
    controller.getPartnerAccountJobFavorite
);
partnerAccountJobFavoritesRouter.put(
    partnerAccountJobFavorites.PUT_PARTNERACCOUNTJOBFAVORITE,
    controller.updatePartnerAccountJobFavorite
);
partnerAccountJobFavoritesRouter.post(
    partnerAccountJobFavorites.POST_PARTNERACCOUNTJOBFAVORITE,
    controller.createPartnerAccountJobFavorite
);
partnerAccountJobFavoritesRouter.patch(
    partnerAccountJobFavorites.PATCH_PARTNERACCOUNTJOBFAVORITE,
    controller.patchPartnerAccountJobFavorite
);
partnerAccountJobFavoritesRouter.delete(
    partnerAccountJobFavorites.DELETE_PARTNERACCOUNTJOBFAVORITE,
    controller.deletePartnerAccountJobFavorite
);
partnerAccountJobFavoritesRouter.get(
    partnerAccountJobFavorites.GET_PARTNERACCOUNTJOBFAVORITES,
    controller.getPartnerAccountJobFavorites
);

export default partnerAccountJobFavoritesRouter;
