import { JobProgressEvaluations } from '../model/jobProgressEvaluations';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getJobProgressEvaluation = (req: any, res: any) => {
    return new JobProgressEvaluations()
        .getJobProgressEvaluation(req)
        .then((jobProgressEvaluations: any) => {
            if (jobProgressEvaluations === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvaluation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvaluation fetch succeeded.',
                    data: jobProgressEvaluations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluation fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProgressEvaluation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressEvaluation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressEvaluations()
        .updateJobProgressEvaluation(req)
        .then((jobProgressEvaluations: any) => {
            if (jobProgressEvaluations === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvaluation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvaluation update succeeded.',
                    data: jobProgressEvaluations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluation update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createJobProgressEvaluation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressEvaluation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressEvaluations()
        .createJobProgressEvaluation(req)
        .then((jobProgressEvaluations: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressEvaluation creation succeeded.',
                data: jobProgressEvaluations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluation creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProgressEvaluation = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressEvaluation creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressEvaluations()
        .patchJobProgressEvaluation(req)
        .then((jobProgressEvaluations: any) => {
            if (jobProgressEvaluations === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvaluation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvaluation patch succeeded.',
                    data: jobProgressEvaluations
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluation patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProgressEvaluation = (req: any, res: any) => {
    return new JobProgressEvaluations()
        .deleteJobProgressEvaluation(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressEvaluation reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressEvaluation delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluation delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProgressEvaluations = (req: any, res: any) => {
    return new JobProgressEvaluations()
        .getJobProgressEvaluations(req)
        .then((jobProgressEvaluations: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressEvaluations fetch succeeded.',
                data: jobProgressEvaluations
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressEvaluations fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
