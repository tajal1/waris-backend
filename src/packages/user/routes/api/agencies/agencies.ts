import { agencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
import { validate } from '../../../validation/validationMiddleware';

const agenciesRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/agency/AgenciesController');
agenciesRouter.post(agencies.POST_AGENCY, validate(), controller.createAgency);
agenciesRouter.put(agencies.PUT_AGENCY, validate(), controller.updateAgency);
agenciesRouter.patch(agencies.PATCH_AGENCY, validate(), controller.patchAgency);
agenciesRouter.get(agencies.GET_AGENCIES, controller.getAgencies);
agenciesRouter.get(agencies.GET_AGENCY, controller.getAgency);
agenciesRouter.delete(agencies.DELETE_AGENCY, controller.deleteAgency);

export default agenciesRouter;
