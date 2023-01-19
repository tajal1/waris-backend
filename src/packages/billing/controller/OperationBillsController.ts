import { OperationBills } from '../model/operationBills';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getOperationBill = (req: any, res: any) => {
    return new OperationBills()
        .getOperationBill(req)
        .then((operationBills: any) => {
            if (operationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBill fetch succeeded.',
                    data: operationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationBills()
        .updateOperationBill(req)
        .then((operationBills: any) => {
            if (operationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBill update succeeded.',
                    data: operationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationBills()
        .createOperationBill(req)
        .then((operationBills: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationBill creation succeeded.',
                data: operationBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationBills()
        .patchOperationBill(req)
        .then((operationBills: any) => {
            if (operationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBill patch succeeded.',
                    data: operationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteOperationBill = (req: any, res: any) => {
    return new OperationBills()
        .deleteOperationBill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'OperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationBill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getOperationBills = (req: any, res: any) => {
    return new OperationBills()
        .getOperationBills(req)
        .then((operationBills: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationBills fetch succeeded.',
                data: operationBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationBills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
