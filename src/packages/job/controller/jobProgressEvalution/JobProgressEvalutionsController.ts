import { JobProgressEvalutions } from '../../model/jobProgressEvalutions/jobProgressEvalutions';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobProgressEvalution = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .createJobProgressEvalution(req)
        .then((jobProgressEvalution: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressEvalution creation succeeded.',
                data: jobProgressEvalution
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalution creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProgressEvalution = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .updateJobProgressEvalution(req)
        .then((jobProgressEvalution: any) => {
            if (jobProgressEvalution === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvalution reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvalution update succeeded.',
                    data: jobProgressEvalution
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalution update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProgressEvalution = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .patchJobProgressEvalution(req)
        .then((jobProgressEvalution: any) => {
            if (jobProgressEvalution === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvalution reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvalution patch succeeded.',
                    data: jobProgressEvalution
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalution patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProgressEvalutions = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .getJobProgressEvalutions(req)
        .then((jobProgressEvalutions: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressEvalutions fetch succeeded.',
                data: jobProgressEvalutions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalutions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobProgressEvalution = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .getJobProgressEvalution(req)
        .then((jobProgressEvalution: any) => {
            if (jobProgressEvalution === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvalution reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvalution fetch succeeded.',
                    data: jobProgressEvalution
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalution fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProgressEvalution = (req: any, res: any) => {
    return new JobProgressEvalutions()
        .deleteJobProgressEvalution(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvalution reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvalution delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvalution delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
