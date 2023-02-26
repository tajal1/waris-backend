import { operationReports } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const operationReportsValidationRouter: IRouter = NodeServer.server().router();

import { postOperationReportValidator } from '../schemas/postOperationReport';
import { putOperationReportValidator } from '../schemas/putOperationReport';
import { patchOperationReportValidator } from '../schemas/patchOperationReport';

operationReportsValidationRouter.post(operationReports.POST_OPERATIONREPORT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postOperationReportValidator)
);
operationReportsValidationRouter.put(operationReports.PUT_OPERATIONREPORT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putOperationReportValidator)
);
operationReportsValidationRouter.patch(operationReports.PATCH_OPERATIONREPORT, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchOperationReportValidator)
);

export default operationReportsValidationRouter;
