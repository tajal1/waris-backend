import { partnerAccountResumeAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumeAgenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountResumeAgency/PartnerAccountResumeAgenciesController');

partnerAccountResumeAgenciesRouter.get(
    partnerAccountResumeAgencies.GET_PARTNERACCOUNTRESUMEAGENCY,
    controller.getPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.put(
    partnerAccountResumeAgencies.PUT_PARTNERACCOUNTRESUMEAGENCY,
    controller.updatePartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.post(
    partnerAccountResumeAgencies.POST_PARTNERACCOUNTRESUMEAGENCY,
    controller.createPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.patch(
    partnerAccountResumeAgencies.PATCH_PARTNERACCOUNTRESUMEAGENCY,
    controller.patchPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.delete(
    partnerAccountResumeAgencies.DELETE_PARTNERACCOUNTRESUMEAGENCY,
    controller.deletePartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.get(
    partnerAccountResumeAgencies.GET_PARTNERACCOUNTRESUMEAGENCIES,
    controller.getPartnerAccountResumeAgencies
);

export default partnerAccountResumeAgenciesRouter;
