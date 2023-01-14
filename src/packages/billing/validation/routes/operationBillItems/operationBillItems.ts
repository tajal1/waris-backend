import { operationBillItems } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const operationBillItemsValidationRouter: IRouter = NodeServer.server().router();

import { postOperationBillItemValidator } from '../../schemas/operationBillItem/postOperationBillItem';
import { putOperationBillItemValidator } from '../../schemas/operationBillItem/putOperationBillItem';
import { patchOperationBillItemValidator } from '../../schemas/operationBillItem/patchOperationBillItem';

operationBillItemsValidationRouter.post(operationBillItems.POST_OPERATIONBILLITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postOperationBillItemValidator)
);
operationBillItemsValidationRouter.put(operationBillItems.PUT_OPERATIONBILLITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putOperationBillItemValidator)
);
operationBillItemsValidationRouter.patch(operationBillItems.PATCH_OPERATIONBILLITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchOperationBillItemValidator)
);

export default operationBillItemsValidationRouter;
