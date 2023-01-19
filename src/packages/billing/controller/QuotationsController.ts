import { Quotations } from '../model/quotations';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getQuotation = (req: any, res: any) => {
    return new Quotations()
        .getQuotation(req)
        .then((quotations: any) => {
            if (quotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Quotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Quotation fetch succeeded.',
                    data: quotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateQuotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Quotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Quotations()
        .updateQuotation(req)
        .then((quotations: any) => {
            if (quotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Quotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Quotation update succeeded.',
                    data: quotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createQuotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Quotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Quotations()
        .createQuotation(req)
        .then((quotations: any) => {
            res.status(200).send({
                success: true,
                message: 'Quotation creation succeeded.',
                data: quotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchQuotation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Quotation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Quotations()
        .patchQuotation(req)
        .then((quotations: any) => {
            if (quotations === null) {
                res.status(404).send({
                    success: false,
                    message: 'Quotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Quotation patch succeeded.',
                    data: quotations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteQuotation = (req: any, res: any) => {
    return new Quotations()
        .deleteQuotation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Quotation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Quotation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getQuotations = (req: any, res: any) => {
    return new Quotations()
        .getQuotations(req)
        .then((quotations: any) => {
            res.status(200).send({
                success: true,
                message: 'Quotations fetch succeeded.',
                data: quotations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Quotations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
