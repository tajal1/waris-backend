require('dotenv-flow').config();

// Load business logics
import loadBusinessLogics from './business-logics/logics';
loadBusinessLogics();

import { APP_CONFIG } from './config/app.config';
import { NodeServer, FrameWorks } from 'lib-node-server';
import * as swaggerUi from 'swagger-ui-express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { USE_CONFIGURED_SERVICE_PACKAGE_ROUTES } from './microservices-config';

import swaggerDocument from '../swagger.json';
const nodeServer = NodeServer.server(FrameWorks.EXPRESS);
nodeServer.listen(APP_CONFIG.PORT as number);

//uses body parser
nodeServer.use(bodyParser.urlencoded({ extended: true }));
nodeServer.use(bodyParser.json());
nodeServer.use(cors());

// run microservices
USE_CONFIGURED_SERVICE_PACKAGE_ROUTES();

// switch swagger host
// if (APP_CONFIG.NODE_ENV === 'production') {
//     swaggerDocument.servers[0].url = `${APP_CONFIG.APP_HOST}:${APP_CONFIG.PORT}`;
// }

// if (APP_CONFIG.NODE_ENV !== 'production')
nodeServer.use('/api/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
