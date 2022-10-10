import { PartnerAccountAgencyDetailedProfiles } from '../../model/partnerAccountAgencyDetailedProfiles/partnerAccountAgencyDetailedProfiles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountAgencyDetailedProfile = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .createPartnerAccountAgencyDetailedProfile(req)
        .then((partnerAccountAgencyDetailedProfile: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyDetailedProfile creation succeeded.',
                data: partnerAccountAgencyDetailedProfile
            });
        })
        .catch((errors: any) => {
            console.log("🚀 ~ file: PartnerAccountAgencyDetailedProfilesController.ts ~ line 14 ~ createPartnerAccountAgencyDetailedProfile ~ errors", errors)
            
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfile creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountAgencyDetailedProfile = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .updatePartnerAccountAgencyDetailedProfile(req)
        .then((partnerAccountAgencyDetailedProfile: any) => {
            if (partnerAccountAgencyDetailedProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyDetailedProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyDetailedProfile update succeeded.',
                    data: partnerAccountAgencyDetailedProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfile update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountAgencyDetailedProfile = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .patchPartnerAccountAgencyDetailedProfile(req)
        .then((partnerAccountAgencyDetailedProfile: any) => {
            if (partnerAccountAgencyDetailedProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyDetailedProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyDetailedProfile patch succeeded.',
                    data: partnerAccountAgencyDetailedProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfile patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountAgencyDetailedProfiles = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .getPartnerAccountAgencyDetailedProfiles(req)
        .then((partnerAccountAgencyDetailedProfiles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyDetailedProfiles fetch succeeded.',
                data: partnerAccountAgencyDetailedProfiles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfiles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountAgencyDetailedProfile = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .getPartnerAccountAgencyDetailedProfile(req)
        .then((partnerAccountAgencyDetailedProfile: any) => {
            if (partnerAccountAgencyDetailedProfile === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyDetailedProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyDetailedProfile fetch succeeded.',
                    data: partnerAccountAgencyDetailedProfile
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfile fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountAgencyDetailedProfile = (req: any, res: any) => {
    return new PartnerAccountAgencyDetailedProfiles()
        .deletePartnerAccountAgencyDetailedProfile(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyDetailedProfile reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyDetailedProfile delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyDetailedProfile delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
