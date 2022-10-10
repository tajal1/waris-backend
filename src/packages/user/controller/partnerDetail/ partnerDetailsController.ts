import { PartnerDetails } from '../../model/partnerDetails/partnerDetails';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerDetail = (req: any, res: any) => {
    return new PartnerDetails()
        .createPartnerDetail(req)
        .then((partnerDetail: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerDetail creation succeeded.',
                data: partnerDetail
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetail creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerDetail = (req: any, res: any) => {
    return new PartnerDetails()
        .updatePartnerDetail(req)
        .then((partnerDetail: any) => {
            if (partnerDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerDetail update succeeded.',
                    data: partnerDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetail update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerDetail = (req: any, res: any) => {
    return new PartnerDetails()
        .patchPartnerDetail(req)
        .then((partnerDetail: any) => {
            if (partnerDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerDetail patch succeeded.',
                    data: partnerDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetail patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerDetails = (req: any, res: any) => {
    return new PartnerDetails()
        .getPartnerDetails(req)
        .then((partnerDetails: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerDetails fetch succeeded.',
                data: partnerDetails
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetails fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerDetail = (req: any, res: any) => {
    return new PartnerDetails()
        .getPartnerDetail(req)
        .then((partnerDetail: any) => {
            if (partnerDetail === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerDetail fetch succeeded.',
                    data: partnerDetail
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetail fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerDetail = (req: any, res: any) => {
    return new PartnerDetails()
        .deletePartnerDetail(req)
        .then((deleted: any) => {
            if (!deleted) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerDetail delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerDetail delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
