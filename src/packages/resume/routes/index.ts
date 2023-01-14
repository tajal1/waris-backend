import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import partnerAccountResumesRouter from './api/partnerAccountResumes/partnerAccountResumes';
import partnerAccountResumesValidationRouter from '../validation/routes/partnerAccountResumes/partnerAccountResumes';
import partnerAccountExperiencesRouter from './api/partnerAccountExperiences/partnerAccountExperiences';
import partnerAccountExperiencesValidationRouter from '../validation/routes/partnerAccountExperiences/partnerAccountExperiences';
// add new route

nodeServer.use(partnerAccountResumesValidationRouter);
nodeServer.use(partnerAccountResumesRouter);
nodeServer.use(partnerAccountExperiencesValidationRouter);
nodeServer.use(partnerAccountExperiencesRouter);
// use new route
