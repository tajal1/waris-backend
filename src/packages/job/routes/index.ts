import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import jobsRouter from './api/jobs/jobs';
// add new route

nodeServer.use(jobsRouter);
// use new route
