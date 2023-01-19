import { PartnerAccountExperiences } from '../model/partnerAccountExperiences';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountExperience = (req: any, res: any) => {
    return new PartnerAccountExperiences()
        .getPartnerAccountExperience(req)
        .then((partnerAccountExperiences: any) => {
            if (partnerAccountExperiences === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountExperience reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountExperience fetch succeeded.',
                    data: partnerAccountExperiences
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperience fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountExperience = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountExperience creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountExperiences()
        .updatePartnerAccountExperience(req)
        .then((partnerAccountExperiences: any) => {
            if (partnerAccountExperiences === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountExperience reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountExperience update succeeded.',
                    data: partnerAccountExperiences
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperience update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountExperience = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountExperience creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountExperiences()
        .createPartnerAccountExperience(req)
        .then((partnerAccountExperiences: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountExperience creation succeeded.',
                data: partnerAccountExperiences
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperience creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountExperience = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountExperience creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountExperiences()
        .patchPartnerAccountExperience(req)
        .then((partnerAccountExperiences: any) => {
            if (partnerAccountExperiences === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountExperience reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountExperience patch succeeded.',
                    data: partnerAccountExperiences
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperience patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountExperience = (req: any, res: any) => {
    return new PartnerAccountExperiences()
        .deletePartnerAccountExperience(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountExperience reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountExperience delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperience delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountExperiences = (req: any, res: any) => {
    return new PartnerAccountExperiences()
        .getPartnerAccountExperiences(req)
        .then((partnerAccountExperiences: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountExperiences fetch succeeded.',
                data: partnerAccountExperiences
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountExperiences fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
