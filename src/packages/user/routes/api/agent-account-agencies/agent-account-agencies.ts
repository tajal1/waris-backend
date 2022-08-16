import { agentAccountAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgenciesRouter: IRouter = NodeServer.server().getRouter();
import { validate } from '../../../validation/validationMiddleware';

const controller = require('../../../controller/agentAccountAgency/AgentAccountAgenciesController');
agentAccountAgenciesRouter.post(
    agentAccountAgencies.POST_AGENTACCOUNTAGENCY,
    validate(),
    controller.createAgentAccountAgency
);
agentAccountAgenciesRouter.put(
    agentAccountAgencies.PUT_AGENTACCOUNTAGENCY,
    validate(),
    controller.updateAgentAccountAgency
);
agentAccountAgenciesRouter.patch(
    agentAccountAgencies.PATCH_AGENTACCOUNTAGENCY,
    validate(),
    controller.patchAgentAccountAgency
);
agentAccountAgenciesRouter.get(agentAccountAgencies.GET_AGENTACCOUNTAGENCIES, controller.getAgentAccountAgencies);
agentAccountAgenciesRouter.get(agentAccountAgencies.GET_AGENTACCOUNTAGENCY, controller.getAgentAccountAgency);
agentAccountAgenciesRouter.delete(agentAccountAgencies.DELETE_AGENTACCOUNTAGENCY, controller.deleteAgentAccountAgency);

export default agentAccountAgenciesRouter;
