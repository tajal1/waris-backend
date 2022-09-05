import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import partnerAccountResumesRouter from './api/partner-account-resumes/partner-account-resumes';
import partnerAccountExperiencesRouter from './api/partner-account-experiences/partner-account-experiences';
// add new route

nodeServer.use(partnerAccountResumesRouter);
nodeServer.use(partnerAccountExperiencesRouter);
// use new route
