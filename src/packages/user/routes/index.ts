import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

// import authRouter from './api/auth/auth';
// import authPrivateRouter from './api/auth/authPrivate';
import partnersRouter from './api/partners/partners';
import partnerAccountsRouter from './api/partner-accounts/partner-accounts';
import agenciesRouter from './api/agencies/agencies';
import partnerAccountAgenciesRouter from './api/partner-account-agencies/partner-account-agencies';
import partnerAccountProfilesRouter from './api/partner-account-profiles/partner-account-profiles';
import agentsRouter from './api/agents/agents';
import agentAccountsRouter from './api/agent-accounts/agent-accounts';
import agentAccountAgenciesRouter from './api/agent-account-agencies/agent-account-agencies';
import agentAccountProfilesRouter from './api/agent-account-profiles/agent-account-profiles';
import agencyClientsRouter from './api/agency-clients/agency-clients';
import agencyClientContactsRouter from './api/agency-client-contacts/agency-client-contacts';
// import { authentication } from '../controller/auth/middleware/auth.middleware';
// add new route

// nodeServer.use(authRouter);
// nodeServer.use(authentication());
// nodeServer.use(authPrivateRouter);
nodeServer.use(partnersRouter);
nodeServer.use(partnerAccountsRouter);
nodeServer.use(agenciesRouter);
nodeServer.use(partnerAccountAgenciesRouter);
nodeServer.use(partnerAccountProfilesRouter);
nodeServer.use(agentsRouter);
nodeServer.use(agentAccountsRouter);
nodeServer.use(agentAccountAgenciesRouter);
nodeServer.use(agentAccountProfilesRouter);
nodeServer.use(agencyClientsRouter);
nodeServer.use(agencyClientContactsRouter);
// use new route
