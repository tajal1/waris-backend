import { PartnerAccountResumes } from '../model/partnerAccountResumes';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountResume = (req: any, res: any) => {
    return new PartnerAccountResumes()
        .getPartnerAccountResume(req)
        .then((partnerAccountResumes: any) => {
            if (partnerAccountResumes === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResume reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResume fetch succeeded.',
                    data: partnerAccountResumes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResume fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountResume = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResume creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumes()
        .updatePartnerAccountResume(req)
        .then((partnerAccountResumes: any) => {
            if (partnerAccountResumes === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResume reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResume update succeeded.',
                    data: partnerAccountResumes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResume update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountResume = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResume creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumes()
        .createPartnerAccountResume(req)
        .then((partnerAccountResumes: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountResume creation succeeded.',
                data: partnerAccountResumes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResume creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountResume = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResume creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumes()
        .patchPartnerAccountResume(req)
        .then((partnerAccountResumes: any) => {
            if (partnerAccountResumes === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResume reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResume patch succeeded.',
                    data: partnerAccountResumes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResume patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountResume = (req: any, res: any) => {
    return new PartnerAccountResumes()
        .deletePartnerAccountResume(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResume reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResume delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResume delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountResumes = (req: any, res: any) => {
    return new PartnerAccountResumes()
        .getPartnerAccountResumes(req)
        .then((partnerAccountResumes: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountResumes fetch succeeded.',
                data: partnerAccountResumes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumes fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
