import { partnerAccountAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const partnerAccountAgenciesRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/partnerAccountAgency/PartnerAccountAgenciesController');
import { validate } from '../../../validation/validationMiddleware';

partnerAccountAgenciesRouter.post(
    partnerAccountAgencies.POST_PARTNERACCOUNTAGENCY,
    validate(),
    controller.createPartnerAccountAgency
);
partnerAccountAgenciesRouter.put(
    partnerAccountAgencies.PUT_PARTNERACCOUNTAGENCY,
    validate(),
    controller.updatePartnerAccountAgency
);
partnerAccountAgenciesRouter.patch(
    partnerAccountAgencies.PATCH_PARTNERACCOUNTAGENCY,
    validate(),
    controller.patchPartnerAccountAgency
);
partnerAccountAgenciesRouter.get(
    partnerAccountAgencies.GET_PARTNERACCOUNTAGENCIES,
    controller.getPartnerAccountAgencies
);
partnerAccountAgenciesRouter.get(partnerAccountAgencies.GET_PARTNERACCOUNTAGENCY, controller.getPartnerAccountAgency);
partnerAccountAgenciesRouter.delete(
    partnerAccountAgencies.DELETE_PARTNERACCOUNTAGENCY,
    controller.deletePartnerAccountAgency
);

export default partnerAccountAgenciesRouter;
