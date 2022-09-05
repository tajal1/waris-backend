import { PartnerAccountProfileProfessionalSkills } from '../../model/partnerAccountProfileProfessionalSkills/partnerAccountProfileProfessionalSkills';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPartnerAccountProfileProfessionalSkill = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .createPartnerAccountProfileProfessionalSkill(req)
        .then((partnerAccountProfileProfessionalSkill: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileProfessionalSkill creation succeeded.',
                data: partnerAccountProfileProfessionalSkill
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountProfileProfessionalSkill = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .updatePartnerAccountProfileProfessionalSkill(req)
        .then((partnerAccountProfileProfessionalSkill: any) => {
            if (partnerAccountProfileProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileProfessionalSkill update succeeded.',
                    data: partnerAccountProfileProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountProfileProfessionalSkill = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .patchPartnerAccountProfileProfessionalSkill(req)
        .then((partnerAccountProfileProfessionalSkill: any) => {
            if (partnerAccountProfileProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileProfessionalSkill patch succeeded.',
                    data: partnerAccountProfileProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountProfileProfessionalSkills = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .getPartnerAccountProfileProfessionalSkills(req)
        .then((partnerAccountProfileProfessionalSkills: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountProfileProfessionalSkills fetch succeeded.',
                data: partnerAccountProfileProfessionalSkills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getPartnerAccountProfileProfessionalSkill = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .getPartnerAccountProfileProfessionalSkill(req)
        .then((partnerAccountProfileProfessionalSkill: any) => {
            if (partnerAccountProfileProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileProfessionalSkill fetch succeeded.',
                    data: partnerAccountProfileProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountProfileProfessionalSkill = (req: any, res: any) => {
    return new PartnerAccountProfileProfessionalSkills()
        .deletePartnerAccountProfileProfessionalSkill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountProfileProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountProfileProfessionalSkill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountProfileProfessionalSkill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
