import { ThreadDraftAttachments } from '../model/threadDraftAttachments';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .getThreadDraftAttachment(req)
        .then((threadDraftAttachments: any) => {
            if (threadDraftAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment fetch succeeded.',
                    data: threadDraftAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachment fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadDraftAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraftAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDraftAttachments()
        .updateThreadDraftAttachment(req)
        .then((threadDraftAttachments: any) => {
            if (threadDraftAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment update succeeded.',
                    data: threadDraftAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachment update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadDraftAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraftAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDraftAttachments()
        .createThreadDraftAttachment(req)
        .then((threadDraftAttachments: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadDraftAttachment creation succeeded.',
                data: threadDraftAttachments
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachment creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadDraftAttachment = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraftAttachment creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDraftAttachments()
        .patchThreadDraftAttachment(req)
        .then((threadDraftAttachments: any) => {
            if (threadDraftAttachments === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment patch succeeded.',
                    data: threadDraftAttachments
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachment patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .deleteThreadDraftAttachment(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachment delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadDraftAttachments = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .getThreadDraftAttachments(req)
        .then((threadDraftAttachments: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadDraftAttachments fetch succeeded.',
                data: threadDraftAttachments
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraftAttachments fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
