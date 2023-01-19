import { QuotationItems } from '../model/quotationItems';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getQuotationItem = (req: any, res: any) => {
    return new QuotationItems()
        .getQuotationItem(req)
        .then((quotationItems: any) => {
            if (quotationItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationItem fetch succeeded.',
                    data: quotationItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItem fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateQuotationItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationItems()
        .updateQuotationItem(req)
        .then((quotationItems: any) => {
            if (quotationItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationItem update succeeded.',
                    data: quotationItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItem update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createQuotationItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationItems()
        .createQuotationItem(req)
        .then((quotationItems: any) => {
            res.status(200).send({
                success: true,
                message: 'QuotationItem creation succeeded.',
                data: quotationItems
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItem creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchQuotationItem = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationItem creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationItems()
        .patchQuotationItem(req)
        .then((quotationItems: any) => {
            if (quotationItems === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationItem patch succeeded.',
                    data: quotationItems
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItem patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteQuotationItem = (req: any, res: any) => {
    return new QuotationItems()
        .deleteQuotationItem(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationItem reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationItem delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItem delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getQuotationItems = (req: any, res: any) => {
    return new QuotationItems()
        .getQuotationItems(req)
        .then((quotationItems: any) => {
            res.status(200).send({
                success: true,
                message: 'QuotationItems fetch succeeded.',
                data: quotationItems
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationItems fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
