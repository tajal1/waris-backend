import { agents } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agent/AgentsController');

agentsRouter.get(agents.GET_AGENT, controller.getAgent);
agentsRouter.put(agents.PUT_AGENT, controller.updateAgent);
agentsRouter.post(agents.POST_AGENT, controller.createAgent);
agentsRouter.patch(agents.PATCH_AGENT, controller.patchAgent);
agentsRouter.delete(agents.DELETE_AGENT, controller.deleteAgent);
agentsRouter.get(agents.GET_AGENTS, controller.getAgents);

export default agentsRouter;
