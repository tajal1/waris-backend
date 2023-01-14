import { purchaseOrderItems } from '../../../routes/urls';
import { Validator } from 'lib-form-validator';
import { NodeServer, IRouter } from 'lib-node-server';
const purchaseOrderItemsValidationRouter: IRouter = NodeServer.server().router();

import { postPurchaseOrderItemValidator } from '../../schemas/purchaseOrderItem/postPurchaseOrderItem';
import { putPurchaseOrderItemValidator } from '../../schemas/purchaseOrderItem/putPurchaseOrderItem';
import { patchPurchaseOrderItemValidator } from '../../schemas/purchaseOrderItem/patchPurchaseOrderItem';

purchaseOrderItemsValidationRouter.post(purchaseOrderItems.POST_PURCHASEORDERITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, postPurchaseOrderItemValidator)
);
purchaseOrderItemsValidationRouter.put(purchaseOrderItems.PUT_PURCHASEORDERITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, putPurchaseOrderItemValidator)
);
purchaseOrderItemsValidationRouter.patch(purchaseOrderItems.PATCH_PURCHASEORDERITEM, (req: any, res: any, next: any) =>
    Validator.validate(req, res, next, patchPurchaseOrderItemValidator)
);

export default purchaseOrderItemsValidationRouter;
