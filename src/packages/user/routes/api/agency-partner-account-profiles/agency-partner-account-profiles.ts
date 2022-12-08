import { agencyPartnerAccountProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';

const agencyPartnerAccountProfilesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agencyPartnerAccountProfile/AgencyPartnerAccountProfilesController');

agencyPartnerAccountProfilesRouter.post(
    agencyPartnerAccountProfiles.POST_AGENCYPARTNERACCOUNTPROFILE,
    controller.createAgencyPartnerAccountProfile
);
agencyPartnerAccountProfilesRouter.put(
    agencyPartnerAccountProfiles.PUT_AGENCYPARTNERACCOUNTPROFILE,
    controller.updateAgencyPartnerAccountProfile
);
agencyPartnerAccountProfilesRouter.patch(
    agencyPartnerAccountProfiles.PATCH_AGENCYPARTNERACCOUNTPROFILE,
    controller.patchAgencyPartnerAccountProfile
);
agencyPartnerAccountProfilesRouter.get(
    agencyPartnerAccountProfiles.GET_AGENCYPARTNERACCOUNTPROFILES,
    controller.getAgencyPartnerAccountProfiles
);
agencyPartnerAccountProfilesRouter.get(
    agencyPartnerAccountProfiles.GET_AGENCYPARTNERACCOUNTPROFILE,
    controller.getAgencyPartnerAccountProfile
);
agencyPartnerAccountProfilesRouter.delete(
    agencyPartnerAccountProfiles.DELETE_AGENCYPARTNERACCOUNTPROFILE,
    controller.deleteAgencyPartnerAccountProfile
);

export default agencyPartnerAccountProfilesRouter;
