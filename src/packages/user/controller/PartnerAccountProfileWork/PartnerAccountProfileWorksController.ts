import { PartnerAccountProfileWorks } from '../../model/PartnerAccountProfileWorks/partnerAccountProfileWorks';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountProfileWork = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .createPartnerAccountProfileWork(req)
        .then((partnerAccountProfileWork: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileWork creation succeeded.',
                data: partnerAccountProfileWork
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWork creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountProfileWork = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .updatePartnerAccountProfileWork(req)
        .then((partnerAccountProfileWork: any) => {
            if (partnerAccountProfileWork === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileWork reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileWork update succeeded.',
                    data: partnerAccountProfileWork
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWork update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountProfileWork = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .patchPartnerAccountProfileWork(req)
        .then((partnerAccountProfileWork: any) => {
            if (partnerAccountProfileWork === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileWork reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileWork patch succeeded.',
                    data: partnerAccountProfileWork
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWork patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountProfileWorks = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .getPartnerAccountProfileWorks(req)
        .then((partnerAccountProfileWorks: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileWorks fetch succeeded.',
                data: partnerAccountProfileWorks
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWorks fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountProfileWork = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .getPartnerAccountProfileWork(req)
        .then((partnerAccountProfileWork: any) => {
            if (partnerAccountProfileWork === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileWork reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileWork fetch succeeded.',
                    data: partnerAccountProfileWork
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWork fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountProfileWork = (req: any, res: any) => {
    return new PartnerAccountProfileWorks()
        .deletePartnerAccountProfileWork(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileWork reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileWork delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileWork delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
