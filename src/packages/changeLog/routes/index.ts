import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import agencyChangeLogsRouter from './api/agencyChangeLogs/agencyChangeLogs';
import agencyChangeLogsValidationRouter from '../validation/routes/agencyChangeLogs/agencyChangeLogs';
import agencyChangeLogDetailsRouter from './api/agencyChangeLogDetails/agencyChangeLogDetails';
import agencyChangeLogDetailsValidationRouter from '../validation/routes/agencyChangeLogDetails/agencyChangeLogDetails';
import agencyChangeLogDetailAttributesRouter from './api/agencyChangeLogDetailAttributes/agencyChangeLogDetailAttributes';
import agencyChangeLogDetailAttributesValidationRouter from '../validation/routes/agencyChangeLogDetailAttributes/agencyChangeLogDetailAttributes';
// add new route

nodeServer.use(agencyChangeLogsValidationRouter);
nodeServer.use(agencyChangeLogsRouter);
nodeServer.use(agencyChangeLogDetailsValidationRouter);
nodeServer.use(agencyChangeLogDetailsRouter);
nodeServer.use(agencyChangeLogDetailAttributesValidationRouter);
nodeServer.use(agencyChangeLogDetailAttributesRouter);
// use new route
