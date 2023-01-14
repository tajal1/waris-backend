import { partnerAccountAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/partnerAccountAgency/PartnerAccountAgenciesController');

partnerAccountAgenciesRouter.get(partnerAccountAgencies.GET_PARTNERACCOUNTAGENCY, controller.getPartnerAccountAgency);
partnerAccountAgenciesRouter.put(
    partnerAccountAgencies.PUT_PARTNERACCOUNTAGENCY,
    controller.updatePartnerAccountAgency
);
partnerAccountAgenciesRouter.post(
    partnerAccountAgencies.POST_PARTNERACCOUNTAGENCY,
    controller.createPartnerAccountAgency
);
partnerAccountAgenciesRouter.patch(
    partnerAccountAgencies.PATCH_PARTNERACCOUNTAGENCY,
    controller.patchPartnerAccountAgency
);
partnerAccountAgenciesRouter.delete(
    partnerAccountAgencies.DELETE_PARTNERACCOUNTAGENCY,
    controller.deletePartnerAccountAgency
);
partnerAccountAgenciesRouter.get(
    partnerAccountAgencies.GET_PARTNERACCOUNTAGENCIES,
    controller.getPartnerAccountAgencies
);

export default partnerAccountAgenciesRouter;
