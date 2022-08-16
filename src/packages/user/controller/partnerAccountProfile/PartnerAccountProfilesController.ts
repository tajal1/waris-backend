import { PartnerAccountProfiles } from '../../model/partnerAccountProfiles/partnerAccountProfiles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountProfile = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .createPartnerAccountProfile(req)
        .then((partnerAccountProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfile creation succeeded.',
                data: partnerAccountProfile
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountProfile = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .updatePartnerAccountProfile(req)
        .then((partnerAccountProfile: any) => {
            if (partnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfile update succeeded.',
                    data: partnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountProfile = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .patchPartnerAccountProfile(req)
        .then((partnerAccountProfile: any) => {
            if (partnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfile patch succeeded.',
                    data: partnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountProfiles = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .getPartnerAccountProfiles(req)
        .then((partnerAccountProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfiles fetch succeeded.',
                data: partnerAccountProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountProfile = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .getPartnerAccountProfile(req)
        .then((partnerAccountProfile: any) => {
            if (partnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfile fetch succeeded.',
                    data: partnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountProfile = (req: any, res: any) => {
    return new PartnerAccountProfiles()
        .deletePartnerAccountProfile(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
