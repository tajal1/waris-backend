import { partnerDetails } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerDetailsRouter: IRouter = NodeServer.server().router();
const controller = require('./../../../controller/partnerDetail/ partnerDetailsController');

partnerDetailsRouter.post(partnerDetails.POST_PARTNERDETAIL, controller.createPartnerDetail);
partnerDetailsRouter.put(partnerDetails.PUT_PARTNERDETAIL, controller.updatePartnerDetail);
partnerDetailsRouter.patch(partnerDetails.PATCH_PARTNERDETAIL, controller.patchPartnerDetail);
partnerDetailsRouter.get(partnerDetails.GET_PARTNERDETAILS, controller.getPartnerDetails);
partnerDetailsRouter.get(partnerDetails.GET_PARTNERDETAIL, controller.getPartnerDetail);
partnerDetailsRouter.delete(partnerDetails.DELETE_PARTNERDETAIL, controller.deletePartnerDetail);

export default partnerDetailsRouter;
