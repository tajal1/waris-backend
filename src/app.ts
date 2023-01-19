require('dotenv-flow').config();

import { APP_CONFIG } from './config/app.config';
import { NodeServer, FrameWorks } from 'lib-node-server';
import * as swaggerUi from 'swagger-ui-express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { USE_CONFIGURED_SERVICE_PACKAGE_ROUTES } from './microservices_config/config';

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

nodeServer.use('/api/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Default response
import { ErrorHttpResponse } from './private_modules/error/errorHttpResponse.service';
nodeServer.use(function (req: any, res: any) {
    res.status(404).json({
        success: false,
        message: 'API not found',
        errors: new ErrorHttpResponse(new Error('Request is undefined')).generate()
    });
});
