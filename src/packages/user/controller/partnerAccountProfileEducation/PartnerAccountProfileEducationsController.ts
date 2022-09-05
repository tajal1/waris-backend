import { PartnerAccountProfileEducations } from '../../model/partnerAccountProfileEducations/partnerAccountProfileEducations';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountProfileEducation = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .createPartnerAccountProfileEducation(req)
        .then((partnerAccountProfileEducation: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileEducation creation succeeded.',
                data: partnerAccountProfileEducation
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountProfileEducation = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .updatePartnerAccountProfileEducation(req)
        .then((partnerAccountProfileEducation: any) => {
            if (partnerAccountProfileEducation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileEducation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileEducation update succeeded.',
                    data: partnerAccountProfileEducation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountProfileEducation = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .patchPartnerAccountProfileEducation(req)
        .then((partnerAccountProfileEducation: any) => {
            if (partnerAccountProfileEducation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileEducation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileEducation patch succeeded.',
                    data: partnerAccountProfileEducation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountProfileEducations = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .getPartnerAccountProfileEducations(req)
        .then((partnerAccountProfileEducations: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileEducations fetch succeeded.',
                data: partnerAccountProfileEducations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountProfileEducation = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .getPartnerAccountProfileEducation(req)
        .then((partnerAccountProfileEducation: any) => {
            if (partnerAccountProfileEducation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileEducation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileEducation fetch succeeded.',
                    data: partnerAccountProfileEducation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountProfileEducation = (req: any, res: any) => {
    return new PartnerAccountProfileEducations()
        .deletePartnerAccountProfileEducation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileEducation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileEducation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileEducation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
