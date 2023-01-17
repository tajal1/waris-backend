import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import agencyChangeLogsRouter from './api/agencyChangeLogs';
import agencyChangeLogsValidationRouter from '../validation/routes/agencyChangeLogs';
import agencyChangeLogDetailsRouter from './api/agencyChangeLogDetails';
import agencyChangeLogDetailsValidationRouter from '../validation/routes/agencyChangeLogDetails';
import agencyChangeLogDetailAttributesRouter from './api/agencyChangeLogDetailAttributes';
import agencyChangeLogDetailAttributesValidationRouter from '../validation/routes/agencyChangeLogDetailAttributes';
// add new route

nodeServer.use(agencyChangeLogsValidationRouter);
nodeServer.use(agencyChangeLogsRouter);
nodeServer.use(agencyChangeLogDetailsValidationRouter);
nodeServer.use(agencyChangeLogDetailsRouter);
nodeServer.use(agencyChangeLogDetailAttributesValidationRouter);
nodeServer.use(agencyChangeLogDetailAttributesRouter);
// use new route
