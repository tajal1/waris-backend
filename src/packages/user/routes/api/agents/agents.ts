import { agents } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentsRouter: IRouter = NodeServer.server().getRouter();
const controller = require('../../../controller/agent/AgentsController');
import { validate } from '../../../validation/validationMiddleware';

agentsRouter.post(agents.POST_AGENT, controller.createAgent);
agentsRouter.put(agents.PUT_AGENT, controller.updateAgent);
agentsRouter.patch(agents.PATCH_AGENT, controller.patchAgent);
agentsRouter.get(agents.GET_AGENTS, controller.getAgents);
agentsRouter.get(agents.GET_AGENT, controller.getAgent);
agentsRouter.delete(agents.DELETE_AGENT, controller.deleteAgent);

export default agentsRouter;
