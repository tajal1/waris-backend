import { JobRequiredProfessionalSkills } from '../../model/jobRequiredProfessionalSkills/jobRequiredProfessionalSkills';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobRequiredProfessionalSkill = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .createJobRequiredProfessionalSkill(req)
        .then((jobRequiredProfessionalSkill: any) => {
            res.status(200).send({
                success: true,
                message: 'JobRequiredProfessionalSkill creation succeeded.',
                data: jobRequiredProfessionalSkill
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkill creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobRequiredProfessionalSkill = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .updateJobRequiredProfessionalSkill(req)
        .then((jobRequiredProfessionalSkill: any) => {
            if (jobRequiredProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobRequiredProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobRequiredProfessionalSkill update succeeded.',
                    data: jobRequiredProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkill update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobRequiredProfessionalSkill = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .patchJobRequiredProfessionalSkill(req)
        .then((jobRequiredProfessionalSkill: any) => {
            if (jobRequiredProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobRequiredProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobRequiredProfessionalSkill patch succeeded.',
                    data: jobRequiredProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkill patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobRequiredProfessionalSkills = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .getJobRequiredProfessionalSkills(req)
        .then((jobRequiredProfessionalSkills: any) => {
            res.status(200).send({
                success: true,
                message: 'JobRequiredProfessionalSkills fetch succeeded.',
                data: jobRequiredProfessionalSkills
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkills fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobRequiredProfessionalSkill = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .getJobRequiredProfessionalSkill(req)
        .then((jobRequiredProfessionalSkill: any) => {
            if (jobRequiredProfessionalSkill === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobRequiredProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobRequiredProfessionalSkill fetch succeeded.',
                    data: jobRequiredProfessionalSkill
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkill fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobRequiredProfessionalSkill = (req: any, res: any) => {
    return new JobRequiredProfessionalSkills()
        .deleteJobRequiredProfessionalSkill(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobRequiredProfessionalSkill reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobRequiredProfessionalSkill delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobRequiredProfessionalSkill delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
