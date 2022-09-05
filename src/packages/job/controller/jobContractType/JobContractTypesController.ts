import { JobContractTypes } from '../../model/jobContractTypes/jobContractTypes';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobContractType = (req: any, res: any) => {
    return new JobContractTypes()
        .createJobContractType(req)
        .then((jobContractType: any) => {
            res.status(200).send({
                success: true,
                message: 'JobContractType creation succeeded.',
                data: jobContractType
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractType creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobContractType = (req: any, res: any) => {
    return new JobContractTypes()
        .updateJobContractType(req)
        .then((jobContractType: any) => {
            if (jobContractType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobContractType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobContractType update succeeded.',
                    data: jobContractType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractType update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobContractType = (req: any, res: any) => {
    return new JobContractTypes()
        .patchJobContractType(req)
        .then((jobContractType: any) => {
            if (jobContractType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobContractType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobContractType patch succeeded.',
                    data: jobContractType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractType patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobContractTypes = (req: any, res: any) => {
    return new JobContractTypes()
        .getJobContractTypes(req)
        .then((jobContractTypes: any) => {
            res.status(200).send({
                success: true,
                message: 'JobContractTypes fetch succeeded.',
                data: jobContractTypes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractTypes fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobContractType = (req: any, res: any) => {
    return new JobContractTypes()
        .getJobContractType(req)
        .then((jobContractType: any) => {
            if (jobContractType === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobContractType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobContractType fetch succeeded.',
                    data: jobContractType
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractType fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobContractType = (req: any, res: any) => {
    return new JobContractTypes()
        .deleteJobContractType(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobContractType reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobContractType delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobContractType delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
