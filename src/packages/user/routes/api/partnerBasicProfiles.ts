import { partnerBasicProfiles } from '../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const partnerBasicProfilesRouter: IRouter = NodeServer.server().router();
const controller = require('../../controller/PartnerBasicProfilesController');

partnerBasicProfilesRouter.post(partnerBasicProfiles.POST_PARTNERBASICPROFILE, controller.createPartnerBasicProfile);
partnerBasicProfilesRouter.put(partnerBasicProfiles.PUT_PARTNERBASICPROFILE, controller.updatePartnerBasicProfile);
partnerBasicProfilesRouter.patch(partnerBasicProfiles.PATCH_PARTNERBASICPROFILE, controller.patchPartnerBasicProfile);
partnerBasicProfilesRouter.get(partnerBasicProfiles.GET_PARTNERBASICPROFILES, controller.getPartnerBasicProfiles);
partnerBasicProfilesRouter.get(partnerBasicProfiles.GET_PARTNERBASICPROFILE, controller.getPartnerBasicProfile);
partnerBasicProfilesRouter.delete(
    partnerBasicProfiles.DELETE_PARTNERBASICPROFILE,
    controller.deletePartnerBasicProfile
);

export default partnerBasicProfilesRouter;
