import { PartnerAccountJobFavorites } from '../model/partnerAccountJobFavorites';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountJobFavorite = (req: any, res: any) => {
    return new PartnerAccountJobFavorites()
        .getPartnerAccountJobFavorite(req)
        .then((partnerAccountJobFavorites: any) => {
            if (partnerAccountJobFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobFavorite fetch succeeded.',
                    data: partnerAccountJobFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorite fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountJobFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJobFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobFavorites()
        .updatePartnerAccountJobFavorite(req)
        .then((partnerAccountJobFavorites: any) => {
            if (partnerAccountJobFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobFavorite update succeeded.',
                    data: partnerAccountJobFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorite update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountJobFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJobFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobFavorites()
        .createPartnerAccountJobFavorite(req)
        .then((partnerAccountJobFavorites: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJobFavorite creation succeeded.',
                data: partnerAccountJobFavorites
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorite creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountJobFavorite = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountJobFavorite creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountJobFavorites()
        .patchPartnerAccountJobFavorite(req)
        .then((partnerAccountJobFavorites: any) => {
            if (partnerAccountJobFavorites === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobFavorite patch succeeded.',
                    data: partnerAccountJobFavorites
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorite patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountJobFavorite = (req: any, res: any) => {
    return new PartnerAccountJobFavorites()
        .deletePartnerAccountJobFavorite(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountJobFavorite reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountJobFavorite delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorite delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountJobFavorites = (req: any, res: any) => {
    return new PartnerAccountJobFavorites()
        .getPartnerAccountJobFavorites(req)
        .then((partnerAccountJobFavorites: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountJobFavorites fetch succeeded.',
                data: partnerAccountJobFavorites
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountJobFavorites fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
