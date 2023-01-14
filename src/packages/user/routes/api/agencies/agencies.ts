import { agencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agency/AgenciesController');

agenciesRouter.get(agencies.GET_AGENCY, controller.getAgency);
agenciesRouter.put(agencies.PUT_AGENCY, controller.updateAgency);
agenciesRouter.post(agencies.POST_AGENCY, controller.createAgency);
agenciesRouter.patch(agencies.PATCH_AGENCY, controller.patchAgency);
agenciesRouter.delete(agencies.DELETE_AGENCY, controller.deleteAgency);
agenciesRouter.get(agencies.GET_AGENCIES, controller.getAgencies);

export default agenciesRouter;
