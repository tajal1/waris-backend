import { AgencyPartnerAccountProfiles } from '../../model/agencyPartnerAccountProfiles/agencyPartnerAccountProfiles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';

export const createAgencyPartnerAccountProfile = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .createAgencyPartnerAccountProfile(req)
        .then((AgencyPartnerAccountProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyPartnerAccountProfile creation succeeded.',
                data: AgencyPartnerAccountProfile
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const updateAgencyPartnerAccountProfile = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .updateAgencyPartnerAccountProfile(req)
        .then((AgencyPartnerAccountProfile: any) => {
            if (AgencyPartnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyPartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyPartnerAccountProfile update succeeded.',
                    data: AgencyPartnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const patchAgencyPartnerAccountProfile = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .patchAgencyPartnerAccountProfile(req)
        .then((AgencyPartnerAccountProfile: any) => {
            if (AgencyPartnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyPartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyPartnerAccountProfile patch succeeded.',
                    data: AgencyPartnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyPartnerAccountProfiles = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .getAgencyPartnerAccountProfiles(req)
        .then((AgencyPartnerAccountProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyPartnerAccountProfiles fetch succeeded.',
                data: AgencyPartnerAccountProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyPartnerAccountProfile = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .getAgencyPartnerAccountProfile(req)
        .then((AgencyPartnerAccountProfile: any) => {
            if (AgencyPartnerAccountProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyPartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyPartnerAccountProfile fetch succeeded.',
                    data: AgencyPartnerAccountProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const deleteAgencyPartnerAccountProfile = (req: any, res: any) => {
    return new AgencyPartnerAccountProfiles()
        .deleteAgencyPartnerAccountProfile(req)
        .then((deleted: any) => {
            if (!deleted) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyPartnerAccountProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyPartnerAccountProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyPartnerAccountProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
