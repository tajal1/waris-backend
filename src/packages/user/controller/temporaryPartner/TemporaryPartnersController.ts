import { TemporaryPartners } from '../../model/temporaryPartners/temporaryPartners';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createTemporaryPartner = (req: any, res: any) => {
    return new TemporaryPartners()
        .createTemporaryPartner(req)
        .then((temporaryPartner: any) => {
            res.status(200).send({
                success: true,
                message: 'TemporaryPartner creation succeeded.',
                data: temporaryPartner
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartner creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateTemporaryPartner = (req: any, res: any) => {
    return new TemporaryPartners()
        .updateTemporaryPartner(req)
        .then((temporaryPartner: any) => {
            if (temporaryPartner === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemporaryPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemporaryPartner update succeeded.',
                    data: temporaryPartner
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartner update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchTemporaryPartner = (req: any, res: any) => {
    return new TemporaryPartners()
        .patchTemporaryPartner(req)
        .then((temporaryPartner: any) => {
            if (temporaryPartner === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemporaryPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemporaryPartner patch succeeded.',
                    data: temporaryPartner
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartner patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getTemporaryPartners = (req: any, res: any) => {
    return new TemporaryPartners()
        .getTemporaryPartners(req)
        .then((temporaryPartners: any) => {
            res.status(200).send({
                success: true,
                message: 'TemporaryPartners fetch succeeded.',
                data: temporaryPartners
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartners fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getTemporaryPartner = (req: any, res: any) => {
    return new TemporaryPartners()
        .getTemporaryPartner(req)
        .then((temporaryPartner: any) => {
            if (temporaryPartner === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemporaryPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemporaryPartner fetch succeeded.',
                    data: temporaryPartner
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartner fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteTemporaryPartner = (req: any, res: any) => {
    return new TemporaryPartners()
        .deleteTemporaryPartner(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'TemporaryPartner reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemporaryPartner delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemporaryPartner delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
