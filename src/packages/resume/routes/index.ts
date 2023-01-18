import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import partnerAccountResumesRouter from './api/partnerAccountResumes';
import partnerAccountResumesValidationRouter from '../validation/routes/partnerAccountResumes';
import partnerAccountExperiencesRouter from './api/partnerAccountExperiences';
import partnerAccountExperiencesValidationRouter from '../validation/routes/partnerAccountExperiences';
// add new route

nodeServer.use(partnerAccountResumesValidationRouter);
nodeServer.use(partnerAccountResumesRouter);
nodeServer.use(partnerAccountExperiencesValidationRouter);
nodeServer.use(partnerAccountExperiencesRouter);
// use new route
