import { schemas } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const schemasRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/AgencySchema/agencySchemaController');

schemasRouter.post(schemas.POST_SCHEMA, controller.createAgencySchema);
schemasRouter.put(schemas.PUT_SCHEMA, controller.updateAgencySchema);
schemasRouter.patch(schemas.PATCH_SCHEMA, controller.patchAgencySchema);
schemasRouter.get(schemas.GET_SCHEMAS, controller.getAgencySchemas);
schemasRouter.get(schemas.GET_SCHEMA, controller.getAgencySchema);
schemasRouter.delete(schemas.DELETE_SCHEMA, controller.deleteAgencySchema);

export default schemasRouter;
