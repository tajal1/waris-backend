import { PurchaseOrderItems } from '../model/purchaseOrderItems';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPurchaseOrderItem = (req: any, res: any) => {
    return new PurchaseOrderItems()
        .getPurchaseOrderItem(req)
        .then((purchaseOrderItems: any) => {
            if (purchaseOrderItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrderItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrderItem fetch succeeded.',
                    data: purchaseOrderItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItem fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePurchaseOrderItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrderItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrderItems()
        .updatePurchaseOrderItem(req)
        .then((purchaseOrderItems: any) => {
            if (purchaseOrderItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrderItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrderItem update succeeded.',
                    data: purchaseOrderItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItem update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPurchaseOrderItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrderItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrderItems()
        .createPurchaseOrderItem(req)
        .then((purchaseOrderItems: any) => {
            res.status(200).send({
                success: true,
                message: 'PurchaseOrderItem creation succeeded.',
                data: purchaseOrderItems
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItem creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPurchaseOrderItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrderItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrderItems()
        .patchPurchaseOrderItem(req)
        .then((purchaseOrderItems: any) => {
            if (purchaseOrderItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrderItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrderItem patch succeeded.',
                    data: purchaseOrderItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItem patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePurchaseOrderItem = (req: any, res: any) => {
    return new PurchaseOrderItems()
        .deletePurchaseOrderItem(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrderItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrderItem delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItem delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPurchaseOrderItems = (req: any, res: any) => {
    return new PurchaseOrderItems()
        .getPurchaseOrderItems(req)
        .then((purchaseOrderItems: any) => {
            res.status(200).send({
                success: true,
                message: 'PurchaseOrderItems fetch succeeded.',
                data: purchaseOrderItems
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrderItems fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
