import { ThreadDraftAttachments } from '../../model/threadDraftAttachments/threadDraftAttachments';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .createThreadDraftAttachment(req)
        .then((threadDraftAttachment: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadDraftAttachment creation succeeded.',
                data: threadDraftAttachment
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
export const updateThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .updateThreadDraftAttachment(req)
        .then((threadDraftAttachment: any) => {
            if (threadDraftAttachment === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment update succeeded.',
                    data: threadDraftAttachment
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
export const patchThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .patchThreadDraftAttachment(req)
        .then((threadDraftAttachment: any) => {
            if (threadDraftAttachment === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment patch succeeded.',
                    data: threadDraftAttachment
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

export const getThreadDraftAttachment = (req: any, res: any) => {
    return new ThreadDraftAttachments()
        .getThreadDraftAttachment(req)
        .then((threadDraftAttachment: any) => {
            if (threadDraftAttachment === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraftAttachment reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraftAttachment fetch succeeded.',
                    data: threadDraftAttachment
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
