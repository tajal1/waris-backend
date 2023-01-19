import { JobProgresses } from '../model/jobProgresses';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getJobProgress = (req: any, res: any) => {
    return new JobProgresses()
        .getJobProgress(req)
        .then((jobProgresses: any) => {
            if (jobProgresses === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgress reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgress fetch succeeded.',
                    data: jobProgresses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgress fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProgress = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgress creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgresses()
        .updateJobProgress(req)
        .then((jobProgresses: any) => {
            if (jobProgresses === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgress reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgress update succeeded.',
                    data: jobProgresses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgress update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createJobProgress = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgress creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgresses()
        .createJobProgress(req)
        .then((jobProgresses: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgress creation succeeded.',
                data: jobProgresses
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgress creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProgress = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgress creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgresses()
        .patchJobProgress(req)
        .then((jobProgresses: any) => {
            if (jobProgresses === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgress reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgress patch succeeded.',
                    data: jobProgresses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgress patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProgress = (req: any, res: any) => {
    return new JobProgresses()
        .deleteJobProgress(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgress reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgress delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgress delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProgresses = (req: any, res: any) => {
    return new JobProgresses()
        .getJobProgresses(req)
        .then((jobProgresses: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgresses fetch succeeded.',
                data: jobProgresses
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgresses fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
