import { JobSalesAgents } from '../model/jobSalesAgents';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getJobSalesAgent = (req: any, res: any) => {
    return new JobSalesAgents()
        .getJobSalesAgent(req)
        .then((jobSalesAgents: any) => {
            if (jobSalesAgents === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobSalesAgent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobSalesAgent fetch succeeded.',
                    data: jobSalesAgents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgent fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobSalesAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobSalesAgent creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobSalesAgents()
        .updateJobSalesAgent(req)
        .then((jobSalesAgents: any) => {
            if (jobSalesAgents === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobSalesAgent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobSalesAgent update succeeded.',
                    data: jobSalesAgents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgent update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createJobSalesAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobSalesAgent creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobSalesAgents()
        .createJobSalesAgent(req)
        .then((jobSalesAgents: any) => {
            res.status(200).send({
                success: true,
                message: 'JobSalesAgent creation succeeded.',
                data: jobSalesAgents
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgent creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobSalesAgent = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobSalesAgent creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobSalesAgents()
        .patchJobSalesAgent(req)
        .then((jobSalesAgents: any) => {
            if (jobSalesAgents === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobSalesAgent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobSalesAgent patch succeeded.',
                    data: jobSalesAgents
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgent patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobSalesAgent = (req: any, res: any) => {
    return new JobSalesAgents()
        .deleteJobSalesAgent(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobSalesAgent reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobSalesAgent delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgent delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobSalesAgents = (req: any, res: any) => {
    return new JobSalesAgents()
        .getJobSalesAgents(req)
        .then((jobSalesAgents: any) => {
            res.status(200).send({
                success: true,
                message: 'JobSalesAgents fetch succeeded.',
                data: jobSalesAgents
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobSalesAgents fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
