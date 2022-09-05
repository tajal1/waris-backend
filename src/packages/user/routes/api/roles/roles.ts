import { roles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const rolesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/role/RolesController');
rolesRouter.post(roles.POST_ROLE, controller.createRole);
rolesRouter.put(roles.PUT_ROLE, controller.updateRole);
rolesRouter.patch(roles.PATCH_ROLE, controller.patchRole);
rolesRouter.get(roles.GET_ROLES, controller.getRoles);
rolesRouter.get(roles.GET_ROLE, controller.getRole);
rolesRouter.delete(roles.DELETE_ROLE, controller.deleteRole);

export default rolesRouter;
