import { partnerAccountProfiles } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountProfilesRouter: IRouter = NodeServer.server().getRouter();
import { validate } from '../../../validation/validationMiddleware';

const controller = require('../../../controller/partnerAccountProfile/PartnerAccountProfilesController');
partnerAccountProfilesRouter.post(
    partnerAccountProfiles.POST_PARTNERACCOUNTPROFILE,
    validate(),
    controller.createPartnerAccountProfile
);
partnerAccountProfilesRouter.put(
    partnerAccountProfiles.PUT_PARTNERACCOUNTPROFILE,
    validate(),
    controller.updatePartnerAccountProfile
);
partnerAccountProfilesRouter.patch(
    partnerAccountProfiles.PATCH_PARTNERACCOUNTPROFILE,
    validate(),
    controller.patchPartnerAccountProfile
);
partnerAccountProfilesRouter.get(
    partnerAccountProfiles.GET_PARTNERACCOUNTPROFILES,
    controller.getPartnerAccountProfiles
);
partnerAccountProfilesRouter.get(partnerAccountProfiles.GET_PARTNERACCOUNTPROFILE, controller.getPartnerAccountProfile);
partnerAccountProfilesRouter.delete(
    partnerAccountProfiles.DELETE_PARTNERACCOUNTPROFILE,
    controller.deletePartnerAccountProfile
);

export default partnerAccountProfilesRouter;
