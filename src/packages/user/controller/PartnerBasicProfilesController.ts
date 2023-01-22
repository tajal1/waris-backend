import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
import { PartnerBasicProfiles } from '../model/partnerBasicProfiles';

export const createPartnerBasicProfile = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .createPartnerBasicProfile(req)
        .then((PartnerBasicProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerBasicProfile creation succeeded.',
                data: PartnerBasicProfile
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const updatePartnerBasicProfile = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .updatePartnerBasicProfile(req)
        .then((PartnerBasicProfile: any) => {
            if (PartnerBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerBasicProfile update succeeded.',
                    data: PartnerBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const patchPartnerBasicProfile = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .patchPartnerBasicProfile(req)
        .then((PartnerBasicProfile: any) => {
            if (PartnerBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerBasicProfile patch succeeded.',
                    data: PartnerBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerBasicProfiles = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .getPartnerBasicProfiles(req)
        .then((PartnerBasicProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerBasicProfiles fetch succeeded.',
                data: PartnerBasicProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerBasicProfile = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .getPartnerBasicProfile(req)
        .then((PartnerBasicProfile: any) => {
            if (PartnerBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerBasicProfile fetch succeeded.',
                    data: PartnerBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const deletePartnerBasicProfile = (req: any, res: any) => {
    return new PartnerBasicProfiles()
        .deletePartnerBasicProfile(req)
        .then((deleted: any) => {
            if (!deleted) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerBasicProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerBasicProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
