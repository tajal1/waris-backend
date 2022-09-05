import { JobWorkStyles } from '../../model/jobWorkStyles/jobWorkStyles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobWorkStyle = (req: any, res: any) => {
    return new JobWorkStyles()
        .createJobWorkStyle(req)
        .then((jobWorkStyle: any) => {
            res.status(200).send({
                success: true,
                message: 'JobWorkStyle creation succeeded.',
                data: jobWorkStyle
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyle creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobWorkStyle = (req: any, res: any) => {
    return new JobWorkStyles()
        .updateJobWorkStyle(req)
        .then((jobWorkStyle: any) => {
            if (jobWorkStyle === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobWorkStyle reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobWorkStyle update succeeded.',
                    data: jobWorkStyle
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyle update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobWorkStyle = (req: any, res: any) => {
    return new JobWorkStyles()
        .patchJobWorkStyle(req)
        .then((jobWorkStyle: any) => {
            if (jobWorkStyle === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobWorkStyle reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobWorkStyle patch succeeded.',
                    data: jobWorkStyle
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyle patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobWorkStyles = (req: any, res: any) => {
    return new JobWorkStyles()
        .getJobWorkStyles(req)
        .then((jobWorkStyles: any) => {
            res.status(200).send({
                success: true,
                message: 'JobWorkStyles fetch succeeded.',
                data: jobWorkStyles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobWorkStyle = (req: any, res: any) => {
    return new JobWorkStyles()
        .getJobWorkStyle(req)
        .then((jobWorkStyle: any) => {
            if (jobWorkStyle === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobWorkStyle reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobWorkStyle fetch succeeded.',
                    data: jobWorkStyle
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyle fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobWorkStyle = (req: any, res: any) => {
    return new JobWorkStyles()
        .deleteJobWorkStyle(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobWorkStyle reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobWorkStyle delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobWorkStyle delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
