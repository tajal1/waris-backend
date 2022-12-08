import { PartnerAccountBasicProfiles } from './../../model/partnerAccountBasicProfiles/partnerAccountBasicProfiles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';

export const createPartnerAccountBasicProfile = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .createPartnerAccountBasicProfile(req)
        .then((PartnerAccountBasicProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountBasicProfile creation succeeded.',
                data: PartnerAccountBasicProfile
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const updatePartnerAccountBasicProfile = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .updatePartnerAccountBasicProfile(req)
        .then((PartnerAccountBasicProfile: any) => {
            if (PartnerAccountBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountBasicProfile update succeeded.',
                    data: PartnerAccountBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const patchPartnerAccountBasicProfile = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .patchPartnerAccountBasicProfile(req)
        .then((PartnerAccountBasicProfile: any) => {
            if (PartnerAccountBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountBasicProfile patch succeeded.',
                    data: PartnerAccountBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountBasicProfiles = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .getPartnerAccountBasicProfiles(req)
        .then((PartnerAccountBasicProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountBasicProfiles fetch succeeded.',
                data: PartnerAccountBasicProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountBasicProfile = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .getPartnerAccountBasicProfile(req)
        .then((PartnerAccountBasicProfile: any) => {
            if (PartnerAccountBasicProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountBasicProfile fetch succeeded.',
                    data: PartnerAccountBasicProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const deletePartnerAccountBasicProfile = (req: any, res: any) => {
    return new PartnerAccountBasicProfiles()
        .deletePartnerAccountBasicProfile(req)
        .then((deleted: any) => {
            if (!deleted) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountBasicProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountBasicProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountBasicProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
