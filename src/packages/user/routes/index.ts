import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import authRouter from './api/auth/auth';
import authPrivateRouter from './api/auth/authPrivate';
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
import { authenticate } from '../controller/auth/middleware/auth.middleware';
// add new route

// temporarily public
nodeServer.use(partnersRouter);
nodeServer.use(partnerAccountsRouter);
nodeServer.use(agentsRouter);
nodeServer.use(agentAccountsRouter);

// public routes
nodeServer.use(authRouter);

// auth middlewares
nodeServer.use(authenticate);

// private routes
nodeServer.use(authPrivateRouter);
nodeServer.use(agenciesRouter);
nodeServer.use(partnerAccountAgenciesRouter);
nodeServer.use(partnerAccountProfilesRouter);
nodeServer.use(agentAccountAgenciesRouter);
nodeServer.use(agentAccountProfilesRouter);
nodeServer.use(agencyClientsRouter);
nodeServer.use(agencyClientContactsRouter);
// use new route
