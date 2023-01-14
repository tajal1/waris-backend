import { agentAccounts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountsRouter: IRouter = NodeServer.server().router();
const controller = require('../../../controller/agentAccount/AgentAccountsController');

agentAccountsRouter.get(agentAccounts.GET_AGENTACCOUNT, controller.getAgentAccount);
agentAccountsRouter.put(agentAccounts.PUT_AGENTACCOUNT, controller.updateAgentAccount);
agentAccountsRouter.post(agentAccounts.POST_AGENTACCOUNT, controller.createAgentAccount);
agentAccountsRouter.patch(agentAccounts.PATCH_AGENTACCOUNT, controller.patchAgentAccount);
agentAccountsRouter.delete(agentAccounts.DELETE_AGENTACCOUNT, controller.deleteAgentAccount);
agentAccountsRouter.get(agentAccounts.GET_AGENTACCOUNTS, controller.getAgentAccounts);

export default agentAccountsRouter;
