import { ThreadMessageAttachments } from '../model/threadMessageAttachments';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadMessageAttachment = (req: any, res: any) => {
    return new ThreadMessageAttachments()
        .getThreadMessageAttachment(req)
        .then((threadMessageAttachments: any) => {
            if (threadMessageAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageAttachment fetch succeeded.',
                    data: threadMessageAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachment fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadMessageAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageAttachments()
        .updateThreadMessageAttachment(req)
        .then((threadMessageAttachments: any) => {
            if (threadMessageAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageAttachment update succeeded.',
                    data: threadMessageAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachment update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadMessageAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageAttachments()
        .createThreadMessageAttachment(req)
        .then((threadMessageAttachments: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageAttachment creation succeeded.',
                data: threadMessageAttachments
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachment creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadMessageAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageAttachments()
        .patchThreadMessageAttachment(req)
        .then((threadMessageAttachments: any) => {
            if (threadMessageAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageAttachment patch succeeded.',
                    data: threadMessageAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachment patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadMessageAttachment = (req: any, res: any) => {
    return new ThreadMessageAttachments()
        .deleteThreadMessageAttachment(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageAttachment delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachment delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadMessageAttachments = (req: any, res: any) => {
    return new ThreadMessageAttachments()
        .getThreadMessageAttachments(req)
        .then((threadMessageAttachments: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageAttachments fetch succeeded.',
                data: threadMessageAttachments
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageAttachments fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
