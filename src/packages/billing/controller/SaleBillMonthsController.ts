import { SaleBillMonths } from '../model/saleBillMonths';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getSaleBillMonth = (req: any, res: any) => {
    return new SaleBillMonths()
        .getSaleBillMonth(req)
        .then((saleBillMonths: any) => {
            if (saleBillMonths === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBillMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBillMonth fetch succeeded.',
                    data: saleBillMonths
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonth fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateSaleBillMonth = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBillMonth creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBillMonths()
        .updateSaleBillMonth(req)
        .then((saleBillMonths: any) => {
            if (saleBillMonths === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBillMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBillMonth update succeeded.',
                    data: saleBillMonths
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonth update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createSaleBillMonth = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBillMonth creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBillMonths()
        .createSaleBillMonth(req)
        .then((saleBillMonths: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleBillMonth creation succeeded.',
                data: saleBillMonths
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonth creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchSaleBillMonth = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBillMonth creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBillMonths()
        .patchSaleBillMonth(req)
        .then((saleBillMonths: any) => {
            if (saleBillMonths === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBillMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBillMonth patch succeeded.',
                    data: saleBillMonths
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonth patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteSaleBillMonth = (req: any, res: any) => {
    return new SaleBillMonths()
        .deleteSaleBillMonth(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBillMonth reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBillMonth delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonth delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getSaleBillMonths = (req: any, res: any) => {
    return new SaleBillMonths()
        .getSaleBillMonths(req)
        .then((saleBillMonths: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleBillMonths fetch succeeded.',
                data: saleBillMonths
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBillMonths fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
