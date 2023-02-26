import OperationReports from '../model/operationReports';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getOperationReport = (req: any, res: any) => {
    return new OperationReports()
        .getOperationReport(req)
        .then((operationReports: any) => {
            if (operationReports === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationReport reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationReport fetch succeeded.',
                    data: operationReports
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReport fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateOperationReport = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationReport creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationReports()
        .updateOperationReport(req)
        .then((operationReports: any) => {
            if (operationReports === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationReport reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationReport update succeeded.',
                    data: operationReports
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReport update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createOperationReport = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationReport creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationReports()
        .createOperationReport(req)
        .then((operationReports: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationReport creation succeeded.',
                data: operationReports
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReport creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchOperationReport = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'OperationReport creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new OperationReports()
        .patchOperationReport(req)
        .then((operationReports: any) => {
            if (operationReports === null) {
                res.status(404).send({
                    success: false,
                    message: 'OperationReport reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationReport patch succeeded.',
                    data: operationReports
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReport patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteOperationReport = (req: any, res: any) => {
    return new OperationReports()
        .deleteOperationReport(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'OperationReport reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'OperationReport delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReport delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getOperationReports = (req: any, res: any) => {
    return new OperationReports()
        .getOperationReports(req)
        .then((operationReports: any) => {
            res.status(200).send({
                success: true,
                message: 'OperationReports fetch succeeded.',
                data: operationReports
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'OperationReports fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
