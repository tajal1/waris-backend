import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import agencyChangeLogsRouter from './api/agency-change-logs/agency-change-logs';
import changeLogDetailsRouter from './api/change-log-details/change-log-details';
import changeLogAttributesRouter from './api/change-log-attributes/change-log-attributes';
// add new route

nodeServer.use(agencyChangeLogsRouter);
nodeServer.use(changeLogDetailsRouter);
nodeServer.use(changeLogAttributesRouter);
// use new route
