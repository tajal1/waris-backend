import { Jobs } from '../../model/jobs/jobs';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJob = (req: any, res: any) => {
    return new Jobs()
        .createJob(req)
        .then((job: any) => {
            res.status(200).send({
                success: true,
                message: 'Job creation succeeded.',
                data: job
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Job creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJob = (req: any, res: any) => {
    return new Jobs()
        .updateJob(req)
        .then((job: any) => {
            if (job === null) {
                res.status(404).send({
                    success: false,
                    message: 'Job reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Job update succeeded.',
                    data: job
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Job update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJob = (req: any, res: any) => {
    return new Jobs()
        .patchJob(req)
        .then((job: any) => {
            if (job === null) {
                res.status(404).send({
                    success: false,
                    message: 'Job reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Job patch succeeded.',
                    data: job
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Job patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobs = (req: any, res: any) => {
    return new Jobs()
        .getJobs(req)
        .then((jobs: any) => {
            res.status(200).send({
                success: true,
                message: 'Jobs fetch succeeded.',
                data: jobs
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Jobs fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJob = (req: any, res: any) => {
    return new Jobs()
        .getJob(req)
        .then((job: any) => {
            if (job === null) {
                res.status(404).send({
                    success: false,
                    message: 'Job reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Job fetch succeeded.',
                    data: job
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Job fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJob = (req: any, res: any) => {
    return new Jobs()
        .deleteJob(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Job reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Job delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Job delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
