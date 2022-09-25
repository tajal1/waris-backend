import { schemas } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const schemasRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/schema/schemasController');

schemasRouter.post(schemas.POST_SCHEMA, controller.createSchema);
schemasRouter.put(schemas.PUT_SCHEMA, controller.updateSchema);
schemasRouter.patch(schemas.PATCH_SCHEMA, controller.patchSchema);
schemasRouter.get(schemas.GET_SCHEMAS, controller.getSchemas);
schemasRouter.get(schemas.GET_SCHEMA, controller.getSchema);
schemasRouter.delete(schemas.DELETE_SCHEMA, controller.deleteSchema);

export default schemasRouter;
