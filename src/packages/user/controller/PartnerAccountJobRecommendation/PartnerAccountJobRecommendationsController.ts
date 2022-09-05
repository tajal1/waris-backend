import { PartnerAccountJobRecommendations } from '../../model/partnerAccountJobRecommendations/partnerAccountJobRecommendations';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountJobRecommendation = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .createPartnerAccountJobRecommendation(req)
        .then((partnerAccountJobRecommendation: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJobRecommendation creation succeeded.',
                data: partnerAccountJobRecommendation
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountJobRecommendation = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .updatePartnerAccountJobRecommendation(req)
        .then((partnerAccountJobRecommendation: any) => {
            if (partnerAccountJobRecommendation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobRecommendation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobRecommendation update succeeded.',
                    data: partnerAccountJobRecommendation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountJobRecommendation = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .patchPartnerAccountJobRecommendation(req)
        .then((partnerAccountJobRecommendation: any) => {
            if (partnerAccountJobRecommendation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobRecommendation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobRecommendation patch succeeded.',
                    data: partnerAccountJobRecommendation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountJobRecommendations = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .getPartnerAccountJobRecommendations(req)
        .then((partnerAccountJobRecommendations: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJobRecommendations fetch succeeded.',
                data: partnerAccountJobRecommendations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountJobRecommendation = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .getPartnerAccountJobRecommendation(req)
        .then((partnerAccountJobRecommendation: any) => {
            if (partnerAccountJobRecommendation === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobRecommendation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobRecommendation fetch succeeded.',
                    data: partnerAccountJobRecommendation
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountJobRecommendation = (req: any, res: any) => {
    return new PartnerAccountJobRecommendations()
        .deletePartnerAccountJobRecommendation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobRecommendation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobRecommendation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobRecommendation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
