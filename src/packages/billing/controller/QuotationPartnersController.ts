import QuotationPartners from '../model/quotationPartners';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getQuotationPartner = (req: any, res: any) => {
    return new QuotationPartners()
        .getQuotationPartner(req)
        .then((quotationPartners: any) => {
            if (quotationPartners === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationPartner fetch succeeded.',
                    data: quotationPartners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartner fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateQuotationPartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationPartner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationPartners()
        .updateQuotationPartner(req)
        .then((quotationPartners: any) => {
            if (quotationPartners === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationPartner update succeeded.',
                    data: quotationPartners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartner update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createQuotationPartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationPartner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationPartners()
        .createQuotationPartner(req)
        .then((quotationPartners: any) => {
            res.status(200).send({
                success: true,
                message: 'QuotationPartner creation succeeded.',
                data: quotationPartners
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartner creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchQuotationPartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'QuotationPartner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new QuotationPartners()
        .patchQuotationPartner(req)
        .then((quotationPartners: any) => {
            if (quotationPartners === null) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationPartner patch succeeded.',
                    data: quotationPartners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartner patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteQuotationPartner = (req: any, res: any) => {
    return new QuotationPartners()
        .deleteQuotationPartner(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'QuotationPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'QuotationPartner delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartner delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getQuotationPartners = (req: any, res: any) => {
    return new QuotationPartners()
        .getQuotationPartners(req)
        .then((quotationPartners: any) => {
            res.status(200).send({
                success: true,
                message: 'QuotationPartners fetch succeeded.',
                data: quotationPartners
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'QuotationPartners fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
