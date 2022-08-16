import { SERVICES } from './microservices_config/config';
import { APP_CONFIG } from './config/app.config';
import { NodeServer, FrameWorks } from 'lib-node-server';
import * as swaggerUi from 'swagger-ui-express';
import bodyParser from 'body-parser';
import cors from 'cors';

import swaggerDocument from '../swagger.json';
const nodeServer = NodeServer.server(FrameWorks.EXPRESS);
nodeServer.listen(APP_CONFIG.PORT as number);

//uses body parser
nodeServer.use(bodyParser.urlencoded({ extended: true }));
nodeServer.use(bodyParser.json());
nodeServer.use(cors());

// run microservices
SERVICES;
nodeServer.use('/api/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
