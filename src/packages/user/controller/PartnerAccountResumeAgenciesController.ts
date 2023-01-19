import { PartnerAccountResumeAgencies } from '../model/partnerAccountResumeAgencies';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountResumeAgency = (req: any, res: any) => {
    return new PartnerAccountResumeAgencies()
        .getPartnerAccountResumeAgency(req)
        .then((partnerAccountResumeAgencies: any) => {
            if (partnerAccountResumeAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResumeAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResumeAgency fetch succeeded.',
                    data: partnerAccountResumeAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgency fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountResumeAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResumeAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumeAgencies()
        .updatePartnerAccountResumeAgency(req)
        .then((partnerAccountResumeAgencies: any) => {
            if (partnerAccountResumeAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResumeAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResumeAgency update succeeded.',
                    data: partnerAccountResumeAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgency update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountResumeAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResumeAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumeAgencies()
        .createPartnerAccountResumeAgency(req)
        .then((partnerAccountResumeAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountResumeAgency creation succeeded.',
                data: partnerAccountResumeAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgency creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountResumeAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountResumeAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountResumeAgencies()
        .patchPartnerAccountResumeAgency(req)
        .then((partnerAccountResumeAgencies: any) => {
            if (partnerAccountResumeAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResumeAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResumeAgency patch succeeded.',
                    data: partnerAccountResumeAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgency patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountResumeAgency = (req: any, res: any) => {
    return new PartnerAccountResumeAgencies()
        .deletePartnerAccountResumeAgency(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountResumeAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountResumeAgency delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgency delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountResumeAgencies = (req: any, res: any) => {
    return new PartnerAccountResumeAgencies()
        .getPartnerAccountResumeAgencies(req)
        .then((partnerAccountResumeAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountResumeAgencies fetch succeeded.',
                data: partnerAccountResumeAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountResumeAgencies fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
