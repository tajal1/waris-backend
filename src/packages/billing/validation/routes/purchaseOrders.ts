import { purchaseOrders } from '../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const purchaseOrdersValidationRouter: IRouter = NodeServer.server().router();

import { postPurchaseOrderValidator } from '../schemas/postPurchaseOrder';
import { putPurchaseOrderValidator } from '../schemas/putPurchaseOrder';
import { patchPurchaseOrderValidator } from '../schemas/patchPurchaseOrder';

purchaseOrdersValidationRouter.post(purchaseOrders.POST_PURCHASEORDER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPurchaseOrderValidator)
);
purchaseOrdersValidationRouter.put(purchaseOrders.PUT_PURCHASEORDER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPurchaseOrderValidator)
);
purchaseOrdersValidationRouter.patch(purchaseOrders.PATCH_PURCHASEORDER, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPurchaseOrderValidator)
);

export default purchaseOrdersValidationRouter;
