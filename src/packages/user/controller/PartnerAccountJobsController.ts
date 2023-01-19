import { PartnerAccountJobs } from '../model/partnerAccountJobs';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountJob = (req: any, res: any) => {
    return new PartnerAccountJobs()
        .getPartnerAccountJob(req)
        .then((partnerAccountJobs: any) => {
            if (partnerAccountJobs === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJob reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJob fetch succeeded.',
                    data: partnerAccountJobs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJob fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountJob = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJob creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobs()
        .updatePartnerAccountJob(req)
        .then((partnerAccountJobs: any) => {
            if (partnerAccountJobs === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJob reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJob update succeeded.',
                    data: partnerAccountJobs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJob update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountJob = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJob creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobs()
        .createPartnerAccountJob(req)
        .then((partnerAccountJobs: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJob creation succeeded.',
                data: partnerAccountJobs
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJob creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountJob = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJob creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobs()
        .patchPartnerAccountJob(req)
        .then((partnerAccountJobs: any) => {
            if (partnerAccountJobs === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJob reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJob patch succeeded.',
                    data: partnerAccountJobs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJob patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountJob = (req: any, res: any) => {
    return new PartnerAccountJobs()
        .deletePartnerAccountJob(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJob reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJob delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJob delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountJobs = (req: any, res: any) => {
    return new PartnerAccountJobs()
        .getPartnerAccountJobs(req)
        .then((partnerAccountJobs: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJobs fetch succeeded.',
                data: partnerAccountJobs
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobs fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
