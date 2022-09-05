import { partnerAccountAgencyDetailedProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgencyDetailedProfilesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountAgencyDetailedProfile/PartnerAccountAgencyDetailedProfilesController');
partnerAccountAgencyDetailedProfilesRouter.post(
    partnerAccountAgencyDetailedProfiles.POST_PARTNERACCOUNTAGENCYDETAILEDPROFILE,
    controller.createPartnerAccountAgencyDetailedProfile
);
partnerAccountAgencyDetailedProfilesRouter.put(
    partnerAccountAgencyDetailedProfiles.PUT_PARTNERACCOUNTAGENCYDETAILEDPROFILE,
    controller.updatePartnerAccountAgencyDetailedProfile
);
partnerAccountAgencyDetailedProfilesRouter.patch(
    partnerAccountAgencyDetailedProfiles.PATCH_PARTNERACCOUNTAGENCYDETAILEDPROFILE,
    controller.patchPartnerAccountAgencyDetailedProfile
);
partnerAccountAgencyDetailedProfilesRouter.get(
    partnerAccountAgencyDetailedProfiles.GET_PARTNERACCOUNTAGENCYDETAILEDPROFILES,
    controller.getPartnerAccountAgencyDetailedProfiles
);
partnerAccountAgencyDetailedProfilesRouter.get(
    partnerAccountAgencyDetailedProfiles.GET_PARTNERACCOUNTAGENCYDETAILEDPROFILE,
    controller.getPartnerAccountAgencyDetailedProfile
);
partnerAccountAgencyDetailedProfilesRouter.delete(
    partnerAccountAgencyDetailedProfiles.DELETE_PARTNERACCOUNTAGENCYDETAILEDPROFILE,
    controller.deletePartnerAccountAgencyDetailedProfile
);

export default partnerAccountAgencyDetailedProfilesRouter;
