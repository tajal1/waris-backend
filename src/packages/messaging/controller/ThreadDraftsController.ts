import { ThreadDrafts } from '../model/threadDrafts';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadDraft = (req: any, res: any) => {
    return new ThreadDrafts()
        .getThreadDraft(req)
        .then((threadDrafts: any) => {
            if (threadDrafts === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraft reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraft fetch succeeded.',
                    data: threadDrafts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraft fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadDraft = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraft creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDrafts()
        .updateThreadDraft(req)
        .then((threadDrafts: any) => {
            if (threadDrafts === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraft reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraft update succeeded.',
                    data: threadDrafts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraft update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadDraft = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraft creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDrafts()
        .createThreadDraft(req)
        .then((threadDrafts: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadDraft creation succeeded.',
                data: threadDrafts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraft creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadDraft = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadDraft creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadDrafts()
        .patchThreadDraft(req)
        .then((threadDrafts: any) => {
            if (threadDrafts === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraft reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraft patch succeeded.',
                    data: threadDrafts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraft patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadDraft = (req: any, res: any) => {
    return new ThreadDrafts()
        .deleteThreadDraft(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadDraft reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadDraft delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDraft delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadDrafts = (req: any, res: any) => {
    return new ThreadDrafts()
        .getThreadDrafts(req)
        .then((threadDrafts: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadDrafts fetch succeeded.',
                data: threadDrafts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadDrafts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
