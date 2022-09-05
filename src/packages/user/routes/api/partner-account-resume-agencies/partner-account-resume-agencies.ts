import { partnerAccountResumeAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountResumeAgenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountResumeAgency/PartnerAccountResumeAgenciesController');
partnerAccountResumeAgenciesRouter.post(
    partnerAccountResumeAgencies.POST_PARTNERACCOUNTRESUMEAGENCY,
    controller.createPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.put(
    partnerAccountResumeAgencies.PUT_PARTNERACCOUNTRESUMEAGENCY,
    controller.updatePartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.patch(
    partnerAccountResumeAgencies.PATCH_PARTNERACCOUNTRESUMEAGENCY,
    controller.patchPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.get(
    partnerAccountResumeAgencies.GET_PARTNERACCOUNTRESUMEAGENCIES,
    controller.getPartnerAccountResumeAgencies
);
partnerAccountResumeAgenciesRouter.get(
    partnerAccountResumeAgencies.GET_PARTNERACCOUNTRESUMEAGENCY,
    controller.getPartnerAccountResumeAgency
);
partnerAccountResumeAgenciesRouter.delete(
    partnerAccountResumeAgencies.DELETE_PARTNERACCOUNTRESUMEAGENCY,
    controller.deletePartnerAccountResumeAgency
);

export default partnerAccountResumeAgenciesRouter;
