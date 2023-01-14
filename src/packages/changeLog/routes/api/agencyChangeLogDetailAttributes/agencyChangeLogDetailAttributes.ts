import { agencyChangeLogDetailAttributes } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogDetailAttributesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyChangeLogDetailAttribute/AgencyChangeLogDetailAttributesController');

agencyChangeLogDetailAttributesRouter.get(
    agencyChangeLogDetailAttributes.GET_AGENCYCHANGELOGDETAILATTRIBUTE,
    controller.getAgencyChangeLogDetailAttribute
);
agencyChangeLogDetailAttributesRouter.put(
    agencyChangeLogDetailAttributes.PUT_AGENCYCHANGELOGDETAILATTRIBUTE,
    controller.updateAgencyChangeLogDetailAttribute
);
agencyChangeLogDetailAttributesRouter.post(
    agencyChangeLogDetailAttributes.POST_AGENCYCHANGELOGDETAILATTRIBUTE,
    controller.createAgencyChangeLogDetailAttribute
);
agencyChangeLogDetailAttributesRouter.patch(
    agencyChangeLogDetailAttributes.PATCH_AGENCYCHANGELOGDETAILATTRIBUTE,
    controller.patchAgencyChangeLogDetailAttribute
);
agencyChangeLogDetailAttributesRouter.delete(
    agencyChangeLogDetailAttributes.DELETE_AGENCYCHANGELOGDETAILATTRIBUTE,
    controller.deleteAgencyChangeLogDetailAttribute
);
agencyChangeLogDetailAttributesRouter.get(
    agencyChangeLogDetailAttributes.GET_AGENCYCHANGELOGDETAILATTRIBUTES,
    controller.getAgencyChangeLogDetailAttributes
);

export default agencyChangeLogDetailAttributesRouter;
