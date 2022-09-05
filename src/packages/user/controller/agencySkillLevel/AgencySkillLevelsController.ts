import { AgencySkillLevels } from '../../model/agencySkillLevels/agencySkillLevels';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createAgencySkillLevel = (req: any, res: any) => {
    return new AgencySkillLevels()
        .createAgencySkillLevel(req)
        .then((agencySkillLevel: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencySkillLevel creation succeeded.',
                data: agencySkillLevel
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevel creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencySkillLevel = (req: any, res: any) => {
    return new AgencySkillLevels()
        .updateAgencySkillLevel(req)
        .then((agencySkillLevel: any) => {
            if (agencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencySkillLevel update succeeded.',
                    data: agencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevel update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencySkillLevel = (req: any, res: any) => {
    return new AgencySkillLevels()
        .patchAgencySkillLevel(req)
        .then((agencySkillLevel: any) => {
            if (agencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencySkillLevel patch succeeded.',
                    data: agencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevel patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencySkillLevels = (req: any, res: any) => {
    return new AgencySkillLevels()
        .getAgencySkillLevels(req)
        .then((agencySkillLevels: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencySkillLevels fetch succeeded.',
                data: agencySkillLevels
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevels fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencySkillLevel = (req: any, res: any) => {
    return new AgencySkillLevels()
        .getAgencySkillLevel(req)
        .then((agencySkillLevel: any) => {
            if (agencySkillLevel === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencySkillLevel fetch succeeded.',
                    data: agencySkillLevel
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevel fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencySkillLevel = (req: any, res: any) => {
    return new AgencySkillLevels()
        .deleteAgencySkillLevel(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencySkillLevel reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencySkillLevel delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencySkillLevel delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
