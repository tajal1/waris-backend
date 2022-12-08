import { partnerAccountBasicProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const partnerAccountBasicProfilesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountBasicProfile/PartnerAccountBasicProfilesController');

partnerAccountBasicProfilesRouter.post(
    partnerAccountBasicProfiles.POST_PARTNERACCOUNTBASICPROFILE,
    controller.createPartnerAccountBasicProfile
);
partnerAccountBasicProfilesRouter.put(
    partnerAccountBasicProfiles.PUT_PARTNERACCOUNTBASICPROFILE,
    controller.updatePartnerAccountBasicProfile
);
partnerAccountBasicProfilesRouter.patch(
    partnerAccountBasicProfiles.PATCH_PARTNERACCOUNTBASICPROFILE,
    controller.patchPartnerAccountBasicProfile
);
partnerAccountBasicProfilesRouter.get(
    partnerAccountBasicProfiles.GET_PARTNERACCOUNTBASICPROFILES,
    controller.getPartnerAccountBasicProfiles
);
partnerAccountBasicProfilesRouter.get(
    partnerAccountBasicProfiles.GET_PARTNERACCOUNTBASICPROFILE,
    controller.getPartnerAccountBasicProfile
);
partnerAccountBasicProfilesRouter.delete(
    partnerAccountBasicProfiles.DELETE_PARTNERACCOUNTBASICPROFILE,
    controller.deletePartnerAccountBasicProfile
);

export default partnerAccountBasicProfilesRouter;
