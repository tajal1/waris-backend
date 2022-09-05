import { PartnerAccountProfileAgencies } from '../../model/partnerAccountProfileAgencies/partnerAccountProfileAgencies';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountProfileAgency = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .createPartnerAccountProfileAgency(req)
        .then((partnerAccountProfileAgency: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileAgency creation succeeded.',
                data: partnerAccountProfileAgency
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgency creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountProfileAgency = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .updatePartnerAccountProfileAgency(req)
        .then((partnerAccountProfileAgency: any) => {
            if (partnerAccountProfileAgency === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileAgency update succeeded.',
                    data: partnerAccountProfileAgency
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgency update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountProfileAgency = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .patchPartnerAccountProfileAgency(req)
        .then((partnerAccountProfileAgency: any) => {
            if (partnerAccountProfileAgency === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileAgency patch succeeded.',
                    data: partnerAccountProfileAgency
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgency patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountProfileAgencies = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .getPartnerAccountProfileAgencies(req)
        .then((partnerAccountProfileAgencies: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileAgencies fetch succeeded.',
                data: partnerAccountProfileAgencies
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgencies fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountProfileAgency = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .getPartnerAccountProfileAgency(req)
        .then((partnerAccountProfileAgency: any) => {
            if (partnerAccountProfileAgency === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileAgency fetch succeeded.',
                    data: partnerAccountProfileAgency
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgency fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountProfileAgency = (req: any, res: any) => {
    return new PartnerAccountProfileAgencies()
        .deletePartnerAccountProfileAgency(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileAgency reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileAgency delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileAgency delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
