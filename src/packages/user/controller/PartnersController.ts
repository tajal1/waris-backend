import { Partners } from '../model/partners';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartner = (req: any, res: any) => {
    return new Partners()
        .getPartner(req)
        .then((partners: any) => {
            if (partners === null) {
                res.status(404).send({
                    success: false,
                    message: 'Partner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Partner fetch succeeded.',
                    data: partners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partner fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Partners()
        .updatePartner(req)
        .then((partners: any) => {
            if (partners === null) {
                res.status(404).send({
                    success: false,
                    message: 'Partner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Partner update succeeded.',
                    data: partners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partner update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Partners()
        .createPartner(req)
        .then((partners: any) => {
            res.status(200).send({
                success: true,
                message: 'Partner creation succeeded.',
                data: partners
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partner creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartner = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Partners()
        .patchPartner(req)
        .then((partners: any) => {
            if (partners === null) {
                res.status(404).send({
                    success: false,
                    message: 'Partner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Partner patch succeeded.',
                    data: partners
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partner patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartner = (req: any, res: any) => {
    return new Partners()
        .deletePartner(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Partner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Partner delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partner delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartners = (req: any, res: any) => {
    return new Partners()
        .getPartners(req)
        .then((partners: any) => {
            res.status(200).send({
                success: true,
                message: 'Partners fetch succeeded.',
                data: partners
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Partners fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
