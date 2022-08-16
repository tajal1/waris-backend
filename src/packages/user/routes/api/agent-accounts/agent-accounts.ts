import { agentAccounts } from '../../urls';
import { NodeServer, IRouter } from 'lib-node-server';
const agentAccountsRouter: IRouter = NodeServer.server().getRouter();
import { validate } from '../../../validation/validationMiddleware';

const controller = require('../../../controller/agentAccount/AgentAccountsController');
agentAccountsRouter.post(agentAccounts.POST_AGENTACCOUNT, validate(), controller.createAgentAccount);
agentAccountsRouter.put(agentAccounts.PUT_AGENTACCOUNT, validate(), controller.updateAgentAccount);
agentAccountsRouter.patch(agentAccounts.PATCH_AGENTACCOUNT, validate(), controller.patchAgentAccount);
agentAccountsRouter.get(agentAccounts.GET_AGENTACCOUNTS, controller.getAgentAccounts);
agentAccountsRouter.get(agentAccounts.GET_AGENTACCOUNT, controller.getAgentAccount);
agentAccountsRouter.delete(agentAccounts.DELETE_AGENTACCOUNT, controller.deleteAgentAccount);

export default agentAccountsRouter;
