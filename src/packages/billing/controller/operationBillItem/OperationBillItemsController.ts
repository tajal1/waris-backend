import { OperationBillItems } from '../../model/operationBillItems/operationBillItems';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createOperationBillItem = (req: any, res: any) => {
    return new OperationBillItems()
        .createOperationBillItem(req)
        .then((operationBillItem: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationBillItem creation succeeded.',
                data: operationBillItem
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItem creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateOperationBillItem = (req: any, res: any) => {
    return new OperationBillItems()
        .updateOperationBillItem(req)
        .then((operationBillItem: any) => {
            if (operationBillItem === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBillItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBillItem update succeeded.',
                    data: operationBillItem
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItem update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchOperationBillItem = (req: any, res: any) => {
    return new OperationBillItems()
        .patchOperationBillItem(req)
        .then((operationBillItem: any) => {
            if (operationBillItem === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBillItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBillItem patch succeeded.',
                    data: operationBillItem
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItem patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getOperationBillItems = (req: any, res: any) => {
    return new OperationBillItems()
        .getOperationBillItems(req)
        .then((operationBillItems: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationBillItems fetch succeeded.',
                data: operationBillItems
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItems fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getOperationBillItem = (req: any, res: any) => {
    return new OperationBillItems()
        .getOperationBillItem(req)
        .then((operationBillItem: any) => {
            if (operationBillItem === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBillItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBillItem fetch succeeded.',
                    data: operationBillItem
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItem fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteOperationBillItem = (req: any, res: any) => {
    return new OperationBillItems()
        .deleteOperationBillItem(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBillItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBillItem delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBillItem delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
