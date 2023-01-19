import { ThreadMessageReadStatuses } from '../model/threadMessageReadStatuses';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadMessageReadStatus = (req: any, res: any) => {
    return new ThreadMessageReadStatuses()
        .getThreadMessageReadStatus(req)
        .then((threadMessageReadStatuses: any) => {
            if (threadMessageReadStatuses === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageReadStatus reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageReadStatus fetch succeeded.',
                    data: threadMessageReadStatuses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatus fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadMessageReadStatus = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageReadStatus creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageReadStatuses()
        .updateThreadMessageReadStatus(req)
        .then((threadMessageReadStatuses: any) => {
            if (threadMessageReadStatuses === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageReadStatus reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageReadStatus update succeeded.',
                    data: threadMessageReadStatuses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatus update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadMessageReadStatus = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageReadStatus creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageReadStatuses()
        .createThreadMessageReadStatus(req)
        .then((threadMessageReadStatuses: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageReadStatus creation succeeded.',
                data: threadMessageReadStatuses
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatus creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadMessageReadStatus = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageReadStatus creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageReadStatuses()
        .patchThreadMessageReadStatus(req)
        .then((threadMessageReadStatuses: any) => {
            if (threadMessageReadStatuses === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageReadStatus reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageReadStatus patch succeeded.',
                    data: threadMessageReadStatuses
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatus patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadMessageReadStatus = (req: any, res: any) => {
    return new ThreadMessageReadStatuses()
        .deleteThreadMessageReadStatus(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageReadStatus reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageReadStatus delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatus delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadMessageReadStatuses = (req: any, res: any) => {
    return new ThreadMessageReadStatuses()
        .getThreadMessageReadStatuses(req)
        .then((threadMessageReadStatuses: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageReadStatuses fetch succeeded.',
                data: threadMessageReadStatuses
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageReadStatuses fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
