import { Threads } from '../model/threads';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThread = (req: any, res: any) => {
    return new Threads()
        .getThread(req)
        .then((threads: any) => {
            if (threads === null) {
                res.status(404).send({
                    success: false,
                    message: 'Thread reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Thread fetch succeeded.',
                    data: threads
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Thread fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThread = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Threads()
        .updateThread(req)
        .then((threads: any) => {
            if (threads === null) {
                res.status(404).send({
                    success: false,
                    message: 'Thread reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Thread update succeeded.',
                    data: threads
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Thread update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThread = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Threads()
        .createThread(req)
        .then((threads: any) => {
            res.status(200).send({
                success: true,
                message: 'Thread creation succeeded.',
                data: threads
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Thread creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThread = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'Partner creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new Threads()
        .patchThread(req)
        .then((threads: any) => {
            if (threads === null) {
                res.status(404).send({
                    success: false,
                    message: 'Thread reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Thread patch succeeded.',
                    data: threads
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Thread patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThread = (req: any, res: any) => {
    return new Threads()
        .deleteThread(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Thread reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Thread delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Thread delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreads = (req: any, res: any) => {
    return new Threads()
        .getThreads(req)
        .then((threads: any) => {
            res.status(200).send({
                success: true,
                message: 'Threads fetch succeeded.',
                data: threads
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Threads fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
