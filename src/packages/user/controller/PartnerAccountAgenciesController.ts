import { PartnerAccountAgencies } from '../model/partnerAccountAgencies';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountAgency = (req: any, res: any) => {
    return new PartnerAccountAgencies()
        .getPartnerAccountAgency(req)
        .then((partnerAccountAgencies: any) => {
            if (partnerAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgency fetch succeeded.',
                    data: partnerAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgency fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencies()
        .updatePartnerAccountAgency(req)
        .then((partnerAccountAgencies: any) => {
            if (partnerAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgency update succeeded.',
                    data: partnerAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgency update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencies()
        .createPartnerAccountAgency(req)
        .then((partnerAccountAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgency creation succeeded.',
                data: partnerAccountAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgency creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountAgency = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgency creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencies()
        .patchPartnerAccountAgency(req)
        .then((partnerAccountAgencies: any) => {
            if (partnerAccountAgencies === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgency patch succeeded.',
                    data: partnerAccountAgencies
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgency patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountAgency = (req: any, res: any) => {
    return new PartnerAccountAgencies()
        .deletePartnerAccountAgency(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgency delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgency delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountAgencies = (req: any, res: any) => {
    return new PartnerAccountAgencies()
        .getPartnerAccountAgencies(req)
        .then((partnerAccountAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencies fetch succeeded.',
                data: partnerAccountAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencies fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
