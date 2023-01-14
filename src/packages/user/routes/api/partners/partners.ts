import { partners } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnersRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partner/PartnersController');

partnersRouter.get(partners.GET_PARTNER, controller.getPartner);
partnersRouter.put(partners.PUT_PARTNER, controller.updatePartner);
partnersRouter.post(partners.POST_PARTNER, controller.createPartner);
partnersRouter.patch(partners.PATCH_PARTNER, controller.patchPartner);
partnersRouter.delete(partners.DELETE_PARTNER, controller.deletePartner);
partnersRouter.get(partners.GET_PARTNERS, controller.getPartners);

export default partnersRouter;
