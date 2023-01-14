import { agencyClients } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyClientsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyClient/AgencyClientsController');

agencyClientsRouter.get(agencyClients.GET_AGENCYCLIENT, controller.getAgencyClient);
agencyClientsRouter.put(agencyClients.PUT_AGENCYCLIENT, controller.updateAgencyClient);
agencyClientsRouter.post(agencyClients.POST_AGENCYCLIENT, controller.createAgencyClient);
agencyClientsRouter.patch(agencyClients.PATCH_AGENCYCLIENT, controller.patchAgencyClient);
agencyClientsRouter.delete(agencyClients.DELETE_AGENCYCLIENT, controller.deleteAgencyClient);
agencyClientsRouter.get(agencyClients.GET_AGENCYCLIENTS, controller.getAgencyClients);

export default agencyClientsRouter;
