import { agencyRoles } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/AgencyRolesController');

agencyRolesRouter.get(agencyRoles.GET_AGENCYROLE, controller.getAgencyRole);
agencyRolesRouter.put(agencyRoles.PUT_AGENCYROLE, controller.updateAgencyRole);
agencyRolesRouter.post(agencyRoles.POST_AGENCYROLE, controller.createAgencyRole);
agencyRolesRouter.patch(agencyRoles.PATCH_AGENCYROLE, controller.patchAgencyRole);
agencyRolesRouter.delete(agencyRoles.DELETE_AGENCYROLE, controller.deleteAgencyRole);
agencyRolesRouter.get(agencyRoles.GET_AGENCYROLES, controller.getAgencyRoles);

export default agencyRolesRouter;
