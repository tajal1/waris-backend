import { operationBills } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const operationBillsValidationRouter: IRouter = NodeServer.server().router();

import { postOperationBillValidator } from '../../schemas/operationBill/postOperationBill';
import { putOperationBillValidator } from '../../schemas/operationBill/putOperationBill';
import { patchOperationBillValidator } from '../../schemas/operationBill/patchOperationBill';

operationBillsValidationRouter.post(operationBills.POST_OPERATIONBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postOperationBillValidator)
);
operationBillsValidationRouter.put(operationBills.PUT_OPERATIONBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putOperationBillValidator)
);
operationBillsValidationRouter.patch(operationBills.PATCH_OPERATIONBILL, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchOperationBillValidator)
);

export default operationBillsValidationRouter;
