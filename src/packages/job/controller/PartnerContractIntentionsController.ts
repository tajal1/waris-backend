import PartnerContractIntentions from '../model/partnerContractIntentions';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getPartnerContractIntention = (req: any, res: any) => {
    return new PartnerContractIntentions()
        .getPartnerContractIntention(req)
        .then((partnerContractIntentions: any) => {
            if (partnerContractIntentions === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerContractIntention reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerContractIntention fetch succeeded.',
                    data: partnerContractIntentions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntention fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerContractIntention = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerContractIntention creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerContractIntentions()
        .updatePartnerContractIntention(req)
        .then((partnerContractIntentions: any) => {
            if (partnerContractIntentions === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerContractIntention reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerContractIntention update succeeded.',
                    data: partnerContractIntentions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntention update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerContractIntention = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerContractIntention creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerContractIntentions()
        .createPartnerContractIntention(req)
        .then((partnerContractIntentions: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerContractIntention creation succeeded.',
                data: partnerContractIntentions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntention creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerContractIntention = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerContractIntention creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerContractIntentions()
        .patchPartnerContractIntention(req)
        .then((partnerContractIntentions: any) => {
            if (partnerContractIntentions === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerContractIntention reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerContractIntention patch succeeded.',
                    data: partnerContractIntentions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntention patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerContractIntention = (req: any, res: any) => {
    return new PartnerContractIntentions()
        .deletePartnerContractIntention(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerContractIntention reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerContractIntention delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntention delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerContractIntentions = (req: any, res: any) => {
    return new PartnerContractIntentions()
        .getPartnerContractIntentions(req)
        .then((partnerContractIntentions: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerContractIntentions fetch succeeded.',
                data: partnerContractIntentions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerContractIntentions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
