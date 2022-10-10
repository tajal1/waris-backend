import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import schemasRouter from './api/schemas/schemas';
// add new route

nodeServer.use(schemasRouter);
// use new route
