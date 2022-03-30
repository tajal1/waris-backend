import { NodeServer } from 'lib-node-server';
import { APP_CONFIG } from './config/app.config';

const http = new NodeServer('express');

http.listen(APP_CONFIG.PORT);
