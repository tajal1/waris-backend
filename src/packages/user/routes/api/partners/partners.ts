import { partners } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnersRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/partner/PartnersController');
import { validate } from '../../../validation/validationMiddleware';
// import { authentication } from '../../../controller/auth/middleware/auth.middleware';

partnersRouter.post(partners.POST_PARTNER, validate(), controller.createPartner);
partnersRouter.put(partners.PUT_PARTNER, validate(), controller.updatePartner);
partnersRouter.patch(partners.PATCH_PARTNER, validate(), controller.patchPartner);
partnersRouter.get(partners.GET_PARTNERS, controller.getPartners);
partnersRouter.get(partners.GET_PARTNER, controller.getPartner);
partnersRouter.delete(partners.DELETE_PARTNER, controller.deletePartner);

export default partnersRouter;
