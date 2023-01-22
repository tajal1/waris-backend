import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

// Default response
import { ErrorHttpResponse } from '../private-modules/error/errorHttpResponse.service';
nodeServer.use(function (req: any, res: any) {
    res.status(404).json({
        success: false,
        message: 'API not found',
        errors: new ErrorHttpResponse(new Error('Request is undefined')).generate()
    });
});
