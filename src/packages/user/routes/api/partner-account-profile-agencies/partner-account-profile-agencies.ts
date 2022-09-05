import { partnerAccountProfileAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountProfileAgenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountProfileAgency/PartnerAccountProfileAgenciesController');
partnerAccountProfileAgenciesRouter.post(
    partnerAccountProfileAgencies.POST_PARTNERACCOUNTPROFILEAGENCY,
    controller.createPartnerAccountProfileAgency
);
partnerAccountProfileAgenciesRouter.put(
    partnerAccountProfileAgencies.PUT_PARTNERACCOUNTPROFILEAGENCY,
    controller.updatePartnerAccountProfileAgency
);
partnerAccountProfileAgenciesRouter.patch(
    partnerAccountProfileAgencies.PATCH_PARTNERACCOUNTPROFILEAGENCY,
    controller.patchPartnerAccountProfileAgency
);
partnerAccountProfileAgenciesRouter.get(
    partnerAccountProfileAgencies.GET_PARTNERACCOUNTPROFILEAGENCIES,
    controller.getPartnerAccountProfileAgencies
);
partnerAccountProfileAgenciesRouter.get(
    partnerAccountProfileAgencies.GET_PARTNERACCOUNTPROFILEAGENCY,
    controller.getPartnerAccountProfileAgency
);
partnerAccountProfileAgenciesRouter.delete(
    partnerAccountProfileAgencies.DELETE_PARTNERACCOUNTPROFILEAGENCY,
    controller.deletePartnerAccountProfileAgency
);

export default partnerAccountProfileAgenciesRouter;
