import { partnerAccountRoles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountRolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountRole/PartnerAccountRolesController');

partnerAccountRolesRouter.get(partnerAccountRoles.GET_PARTNERACCOUNTROLE, controller.getPartnerAccountRole);
partnerAccountRolesRouter.put(partnerAccountRoles.PUT_PARTNERACCOUNTROLE, controller.updatePartnerAccountRole);
partnerAccountRolesRouter.post(partnerAccountRoles.POST_PARTNERACCOUNTROLE, controller.createPartnerAccountRole);
partnerAccountRolesRouter.patch(partnerAccountRoles.PATCH_PARTNERACCOUNTROLE, controller.patchPartnerAccountRole);
partnerAccountRolesRouter.delete(partnerAccountRoles.DELETE_PARTNERACCOUNTROLE, controller.deletePartnerAccountRole);
partnerAccountRolesRouter.get(partnerAccountRoles.GET_PARTNERACCOUNTROLES, controller.getPartnerAccountRoles);

export default partnerAccountRolesRouter;
