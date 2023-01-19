import { PartnerInvoices } from '../model/partnerInvoices';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerInvoice = (req: any, res: any) => {
    return new PartnerInvoices()
        .getPartnerInvoice(req)
        .then((partnerInvoices: any) => {
            if (partnerInvoices === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoice fetch succeeded.',
                    data: partnerInvoices
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoice fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerInvoice = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoice creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoices()
        .updatePartnerInvoice(req)
        .then((partnerInvoices: any) => {
            if (partnerInvoices === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoice update succeeded.',
                    data: partnerInvoices
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoice update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerInvoice = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoice creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoices()
        .createPartnerInvoice(req)
        .then((partnerInvoices: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerInvoice creation succeeded.',
                data: partnerInvoices
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoice creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerInvoice = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoice creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoices()
        .patchPartnerInvoice(req)
        .then((partnerInvoices: any) => {
            if (partnerInvoices === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoice patch succeeded.',
                    data: partnerInvoices
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoice patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerInvoice = (req: any, res: any) => {
    return new PartnerInvoices()
        .deletePartnerInvoice(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoice reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoice delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoice delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerInvoices = (req: any, res: any) => {
    return new PartnerInvoices()
        .getPartnerInvoices(req)
        .then((partnerInvoices: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerInvoices fetch succeeded.',
                data: partnerInvoices
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoices fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
