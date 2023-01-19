import { SaleBills } from '../model/saleBills';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getSaleBill = (req: any, res: any) => {
    return new SaleBills()
        .getSaleBill(req)
        .then((saleBills: any) => {
            if (saleBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBill fetch succeeded.',
                    data: saleBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateSaleBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBills()
        .updateSaleBill(req)
        .then((saleBills: any) => {
            if (saleBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBill update succeeded.',
                    data: saleBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createSaleBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBills()
        .createSaleBill(req)
        .then((saleBills: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleBill creation succeeded.',
                data: saleBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchSaleBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'SaleBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new SaleBills()
        .patchSaleBill(req)
        .then((saleBills: any) => {
            if (saleBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBill patch succeeded.',
                    data: saleBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteSaleBill = (req: any, res: any) => {
    return new SaleBills()
        .deleteSaleBill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'SaleBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'SaleBill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getSaleBills = (req: any, res: any) => {
    return new SaleBills()
        .getSaleBills(req)
        .then((saleBills: any) => {
            res.status(200).send({
                success: true,
                message: 'SaleBills fetch succeeded.',
                data: saleBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'SaleBills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
