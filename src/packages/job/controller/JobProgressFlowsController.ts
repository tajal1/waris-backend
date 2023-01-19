import { JobProgressFlows } from '../model/jobProgressFlows';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getJobProgressFlow = (req: any, res: any) => {
    return new JobProgressFlows()
        .getJobProgressFlow(req)
        .then((jobProgressFlows: any) => {
            if (jobProgressFlows === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressFlow reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressFlow fetch succeeded.',
                    data: jobProgressFlows
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlow fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProgressFlow = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressFlow creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressFlows()
        .updateJobProgressFlow(req)
        .then((jobProgressFlows: any) => {
            if (jobProgressFlows === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressFlow reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressFlow update succeeded.',
                    data: jobProgressFlows
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlow update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createJobProgressFlow = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressFlow creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressFlows()
        .createJobProgressFlow(req)
        .then((jobProgressFlows: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressFlow creation succeeded.',
                data: jobProgressFlows
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlow creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProgressFlow = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressFlow creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressFlows()
        .patchJobProgressFlow(req)
        .then((jobProgressFlows: any) => {
            if (jobProgressFlows === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressFlow reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressFlow patch succeeded.',
                    data: jobProgressFlows
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlow patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProgressFlow = (req: any, res: any) => {
    return new JobProgressFlows()
        .deleteJobProgressFlow(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressFlow reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressFlow delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlow delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProgressFlows = (req: any, res: any) => {
    return new JobProgressFlows()
        .getJobProgressFlows(req)
        .then((jobProgressFlows: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressFlows fetch succeeded.',
                data: jobProgressFlows
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressFlows fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
