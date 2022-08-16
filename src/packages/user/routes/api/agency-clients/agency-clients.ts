import { agencyClients } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
import { validate } from '../../../validation/validationMiddleware';
const agencyClientsRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/agencyClient/AgencyClientsController');
agencyClientsRouter.post(agencyClients.POST_AGENCYCLIENT, validate(), controller.createAgencyClient);
agencyClientsRouter.put(agencyClients.PUT_AGENCYCLIENT, validate(), controller.updateAgencyClient);
agencyClientsRouter.patch(agencyClients.PATCH_AGENCYCLIENT, validate(), controller.patchAgencyClient);
agencyClientsRouter.get(agencyClients.GET_AGENCYCLIENTS, controller.getAgencyClients);
agencyClientsRouter.get(agencyClients.GET_AGENCYCLIENT, controller.getAgencyClient);
agencyClientsRouter.delete(agencyClients.DELETE_AGENCYCLIENT, controller.deleteAgencyClient);

export default agencyClientsRouter;
