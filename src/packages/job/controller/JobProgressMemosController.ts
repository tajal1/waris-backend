import { JobProgressMemos } from '../model/jobProgressMemos';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getJobProgressMemo = (req: any, res: any) => {
    return new JobProgressMemos()
        .getJobProgressMemo(req)
        .then((jobProgressMemos: any) => {
            if (jobProgressMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressMemo fetch succeeded.',
                    data: jobProgressMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobProgressMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressMemos()
        .updateJobProgressMemo(req)
        .then((jobProgressMemos: any) => {
            if (jobProgressMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressMemo update succeeded.',
                    data: jobProgressMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createJobProgressMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressMemos()
        .createJobProgressMemo(req)
        .then((jobProgressMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressMemo creation succeeded.',
                data: jobProgressMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobProgressMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'JobProgressMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new JobProgressMemos()
        .patchJobProgressMemo(req)
        .then((jobProgressMemos: any) => {
            if (jobProgressMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressMemo patch succeeded.',
                    data: jobProgressMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobProgressMemo = (req: any, res: any) => {
    return new JobProgressMemos()
        .deleteJobProgressMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobProgressMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobProgressMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobProgressMemos = (req: any, res: any) => {
    return new JobProgressMemos()
        .getJobProgressMemos(req)
        .then((jobProgressMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'JobProgressMemos fetch succeeded.',
                data: jobProgressMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobProgressMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
