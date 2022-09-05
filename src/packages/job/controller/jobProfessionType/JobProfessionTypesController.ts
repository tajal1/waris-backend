import { JobProfessionTypes } from '../../model/jobProfessionTypes/jobProfessionTypes';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobProfessionType = (req: any, res: any) => {
    return new JobProfessionTypes()
        .createJobProfessionType(req)
        .then((jobProfessionType: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProfessionType creation succeeded.',
                data: jobProfessionType
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionType creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProfessionType = (req: any, res: any) => {
    return new JobProfessionTypes()
        .updateJobProfessionType(req)
        .then((jobProfessionType: any) => {
            if (jobProfessionType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProfessionType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProfessionType update succeeded.',
                    data: jobProfessionType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionType update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProfessionType = (req: any, res: any) => {
    return new JobProfessionTypes()
        .patchJobProfessionType(req)
        .then((jobProfessionType: any) => {
            if (jobProfessionType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProfessionType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProfessionType patch succeeded.',
                    data: jobProfessionType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionType patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProfessionTypes = (req: any, res: any) => {
    return new JobProfessionTypes()
        .getJobProfessionTypes(req)
        .then((jobProfessionTypes: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProfessionTypes fetch succeeded.',
                data: jobProfessionTypes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionTypes fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobProfessionType = (req: any, res: any) => {
    return new JobProfessionTypes()
        .getJobProfessionType(req)
        .then((jobProfessionType: any) => {
            if (jobProfessionType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProfessionType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProfessionType fetch succeeded.',
                    data: jobProfessionType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionType fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProfessionType = (req: any, res: any) => {
    return new JobProfessionTypes()
        .deleteJobProfessionType(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProfessionType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProfessionType delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProfessionType delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
