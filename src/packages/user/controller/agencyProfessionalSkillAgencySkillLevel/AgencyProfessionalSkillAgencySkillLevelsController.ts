import { AgencyProfessionalSkillAgencySkillLevels } from '../../model/agencyProfessionalSkillAgencySkillLevels/agencyProfessionalSkillAgencySkillLevels';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createAgencyProfessionalSkillAgencySkillLevel = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .createAgencyProfessionalSkillAgencySkillLevel(req)
        .then((agencyProfessionalSkillAgencySkillLevel: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyProfessionalSkillAgencySkillLevel creation succeeded.',
                data: agencyProfessionalSkillAgencySkillLevel
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevel creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyProfessionalSkillAgencySkillLevel = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .updateAgencyProfessionalSkillAgencySkillLevel(req)
        .then((agencyProfessionalSkillAgencySkillLevel: any) => {
            if (agencyProfessionalSkillAgencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkillAgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkillAgencySkillLevel update succeeded.',
                    data: agencyProfessionalSkillAgencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevel update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyProfessionalSkillAgencySkillLevel = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .patchAgencyProfessionalSkillAgencySkillLevel(req)
        .then((agencyProfessionalSkillAgencySkillLevel: any) => {
            if (agencyProfessionalSkillAgencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkillAgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkillAgencySkillLevel patch succeeded.',
                    data: agencyProfessionalSkillAgencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevel patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyProfessionalSkillAgencySkillLevels = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .getAgencyProfessionalSkillAgencySkillLevels(req)
        .then((agencyProfessionalSkillAgencySkillLevels: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyProfessionalSkillAgencySkillLevels fetch succeeded.',
                data: agencyProfessionalSkillAgencySkillLevels
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevels fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyProfessionalSkillAgencySkillLevel = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .getAgencyProfessionalSkillAgencySkillLevel(req)
        .then((agencyProfessionalSkillAgencySkillLevel: any) => {
            if (agencyProfessionalSkillAgencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkillAgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkillAgencySkillLevel fetch succeeded.',
                    data: agencyProfessionalSkillAgencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevel fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyProfessionalSkillAgencySkillLevel = (req: any, res: any) => {
    return new AgencyProfessionalSkillAgencySkillLevels()
        .deleteAgencyProfessionalSkillAgencySkillLevel(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyProfessionalSkillAgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyProfessionalSkillAgencySkillLevel delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyProfessionalSkillAgencySkillLevel delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
