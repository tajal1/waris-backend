import { agencyChangeLogDetails } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agencyChangeLogDetailsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyChangeLogDetail/AgencyChangeLogDetailsController');

agencyChangeLogDetailsRouter.get(agencyChangeLogDetails.GET_AGENCYCHANGELOGDETAIL, controller.getAgencyChangeLogDetail);
agencyChangeLogDetailsRouter.put(
    agencyChangeLogDetails.PUT_AGENCYCHANGELOGDETAIL,
    controller.updateAgencyChangeLogDetail
);
agencyChangeLogDetailsRouter.post(
    agencyChangeLogDetails.POST_AGENCYCHANGELOGDETAIL,
    controller.createAgencyChangeLogDetail
);
agencyChangeLogDetailsRouter.patch(
    agencyChangeLogDetails.PATCH_AGENCYCHANGELOGDETAIL,
    controller.patchAgencyChangeLogDetail
);
agencyChangeLogDetailsRouter.delete(
    agencyChangeLogDetails.DELETE_AGENCYCHANGELOGDETAIL,
    controller.deleteAgencyChangeLogDetail
);
agencyChangeLogDetailsRouter.get(
    agencyChangeLogDetails.GET_AGENCYCHANGELOGDETAILS,
    controller.getAgencyChangeLogDetails
);

export default agencyChangeLogDetailsRouter;
