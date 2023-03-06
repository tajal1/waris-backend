import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { REVIEW_STATUSES } from '../../config/constant';

export const deletePurchaseOrder: Logic<any> = async (req: any, Model: any) => {
    try {
        const purchasOrderId = req?.params?.id;

        const purchaseOrder = await Model.getModelById(purchasOrderId);
        const { reviewStatus } = purchaseOrder;

        const isNegotiating = reviewStatus === REVIEW_STATUSES.NEGOTIATING;
        const isUnconfirmed = reviewStatus === REVIEW_STATUSES.UNCONFIRMED;

        if (isNegotiating || isUnconfirmed) {
            return Model.deleteModel({ id: purchasOrderId });
        } else {
            throw new Error('This purchase order is not delatable !');
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('PurchaseOrder', Method.del, deletePurchaseOrder);
