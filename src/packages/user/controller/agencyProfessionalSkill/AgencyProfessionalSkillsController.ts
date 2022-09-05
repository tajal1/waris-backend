import { AgencyProfessionalSkills } from '../../model/agencyProfessionalSkills/agencyProfessionalSkills';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createAgencyProfessionalSkill = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .createAgencyProfessionalSkill(req)
        .then((agencyProfessionalSkill: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyProfessionalSkill creation succeeded.',
                data: agencyProfessionalSkill
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyProfessionalSkill = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .updateAgencyProfessionalSkill(req)
        .then((agencyProfessionalSkill: any) => {
            if (agencyProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkill update succeeded.',
                    data: agencyProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyProfessionalSkill = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .patchAgencyProfessionalSkill(req)
        .then((agencyProfessionalSkill: any) => {
            if (agencyProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkill patch succeeded.',
                    data: agencyProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyProfessionalSkills = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .getAgencyProfessionalSkills(req)
        .then((agencyProfessionalSkills: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyProfessionalSkills fetch succeeded.',
                data: agencyProfessionalSkills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyProfessionalSkill = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .getAgencyProfessionalSkill(req)
        .then((agencyProfessionalSkill: any) => {
            if (agencyProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkill fetch succeeded.',
                    data: agencyProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyProfessionalSkill = (req: any, res: any) => {
    return new AgencyProfessionalSkills()
        .deleteAgencyProfessionalSkill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
