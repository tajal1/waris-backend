import { PurchaseOrders } from '../model/purchaseOrders';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPurchaseOrder = (req: any, res: any) => {
    return new PurchaseOrders()
        .getPurchaseOrder(req)
        .then((purchaseOrders: any) => {
            if (purchaseOrders === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrder reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrder fetch succeeded.',
                    data: purchaseOrders
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrder fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePurchaseOrder = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrder creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrders()
        .updatePurchaseOrder(req)
        .then((purchaseOrders: any) => {
            if (purchaseOrders === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrder reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrder update succeeded.',
                    data: purchaseOrders
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrder update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPurchaseOrder = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrder creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrders()
        .createPurchaseOrder(req)
        .then((purchaseOrders: any) => {
            res.status(200).send({
                success: true,
                message: 'PurchaseOrder creation succeeded.',
                data: purchaseOrders
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrder creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPurchaseOrder = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PurchaseOrder creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PurchaseOrders()
        .patchPurchaseOrder(req)
        .then((purchaseOrders: any) => {
            if (purchaseOrders === null) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrder reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrder patch succeeded.',
                    data: purchaseOrders
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrder patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePurchaseOrder = (req: any, res: any) => {
    return new PurchaseOrders()
        .deletePurchaseOrder(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PurchaseOrder reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PurchaseOrder delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrder delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPurchaseOrders = (req: any, res: any) => {
    return new PurchaseOrders()
        .getPurchaseOrders(req)
        .then((purchaseOrders: any) => {
            res.status(200).send({
                success: true,
                message: 'PurchaseOrders fetch succeeded.',
                data: purchaseOrders
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PurchaseOrders fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
