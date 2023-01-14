import { temporaryPartners } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const temporaryPartnersRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/temporaryPartner/TemporaryPartnersController');

temporaryPartnersRouter.get(temporaryPartners.GET_TEMPORARYPARTNER, controller.getTemporaryPartner);
temporaryPartnersRouter.put(temporaryPartners.PUT_TEMPORARYPARTNER, controller.updateTemporaryPartner);
temporaryPartnersRouter.post(temporaryPartners.POST_TEMPORARYPARTNER, controller.createTemporaryPartner);
temporaryPartnersRouter.patch(temporaryPartners.PATCH_TEMPORARYPARTNER, controller.patchTemporaryPartner);
temporaryPartnersRouter.delete(temporaryPartners.DELETE_TEMPORARYPARTNER, controller.deleteTemporaryPartner);
temporaryPartnersRouter.get(temporaryPartners.GET_TEMPORARYPARTNERS, controller.getTemporaryPartners);

export default temporaryPartnersRouter;
