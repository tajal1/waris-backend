import { PartnerInvoiceOperationBills } from '../model/partnerInvoiceOperationBills';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerInvoiceOperationBill = (req: any, res: any) => {
    return new PartnerInvoiceOperationBills()
        .getPartnerInvoiceOperationBill(req)
        .then((partnerInvoiceOperationBills: any) => {
            if (partnerInvoiceOperationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoiceOperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoiceOperationBill fetch succeeded.',
                    data: partnerInvoiceOperationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerInvoiceOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoiceOperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoiceOperationBills()
        .updatePartnerInvoiceOperationBill(req)
        .then((partnerInvoiceOperationBills: any) => {
            if (partnerInvoiceOperationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoiceOperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoiceOperationBill update succeeded.',
                    data: partnerInvoiceOperationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerInvoiceOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoiceOperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoiceOperationBills()
        .createPartnerInvoiceOperationBill(req)
        .then((partnerInvoiceOperationBills: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerInvoiceOperationBill creation succeeded.',
                data: partnerInvoiceOperationBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerInvoiceOperationBill = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerInvoiceOperationBill creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerInvoiceOperationBills()
        .patchPartnerInvoiceOperationBill(req)
        .then((partnerInvoiceOperationBills: any) => {
            if (partnerInvoiceOperationBills === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoiceOperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoiceOperationBill patch succeeded.',
                    data: partnerInvoiceOperationBills
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerInvoiceOperationBill = (req: any, res: any) => {
    return new PartnerInvoiceOperationBills()
        .deletePartnerInvoiceOperationBill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerInvoiceOperationBill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerInvoiceOperationBill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerInvoiceOperationBills = (req: any, res: any) => {
    return new PartnerInvoiceOperationBills()
        .getPartnerInvoiceOperationBills(req)
        .then((partnerInvoiceOperationBills: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerInvoiceOperationBills fetch succeeded.',
                data: partnerInvoiceOperationBills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerInvoiceOperationBills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
