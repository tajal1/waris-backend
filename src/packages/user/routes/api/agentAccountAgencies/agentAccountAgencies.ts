import { agentAccountAgencies } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountAgenciesRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccountAgency/AgentAccountAgenciesController');

agentAccountAgenciesRouter.get(agentAccountAgencies.GET_AGENTACCOUNTAGENCY, controller.getAgentAccountAgency);
agentAccountAgenciesRouter.put(agentAccountAgencies.PUT_AGENTACCOUNTAGENCY, controller.updateAgentAccountAgency);
agentAccountAgenciesRouter.post(agentAccountAgencies.POST_AGENTACCOUNTAGENCY, controller.createAgentAccountAgency);
agentAccountAgenciesRouter.patch(agentAccountAgencies.PATCH_AGENTACCOUNTAGENCY, controller.patchAgentAccountAgency);
agentAccountAgenciesRouter.delete(agentAccountAgencies.DELETE_AGENTACCOUNTAGENCY, controller.deleteAgentAccountAgency);
agentAccountAgenciesRouter.get(agentAccountAgencies.GET_AGENTACCOUNTAGENCIES, controller.getAgentAccountAgencies);

export default agentAccountAgenciesRouter;
