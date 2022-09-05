import { partnerAccountRoles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountRoles/PartnerAccountRolesController');
partnerAccountRolesRouter.post(partnerAccountRoles.POST_PARTNERACCOUNTROLE, controller.createPartnerAccountRole);
partnerAccountRolesRouter.put(partnerAccountRoles.PUT_PARTNERACCOUNTROLE, controller.updatePartnerAccountRole);
partnerAccountRolesRouter.patch(partnerAccountRoles.PATCH_PARTNERACCOUNTROLE, controller.patchPartnerAccountRole);
partnerAccountRolesRouter.get(partnerAccountRoles.GET_PARTNERACCOUNTROLES, controller.getPartnerAccountRoles);
partnerAccountRolesRouter.get(partnerAccountRoles.GET_PARTNERACCOUNTROLE, controller.getPartnerAccountRole);
partnerAccountRolesRouter.delete(partnerAccountRoles.DELETE_PARTNERACCOUNTROLE, controller.deletePartnerAccountRole);

export default partnerAccountRolesRouter;
