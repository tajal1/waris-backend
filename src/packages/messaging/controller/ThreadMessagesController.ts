import { ThreadMessages } from '../model/threadMessages';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadMessage = (req: any, res: any) => {
    return new ThreadMessages()
        .getThreadMessage(req)
        .then((threadMessages: any) => {
            if (threadMessages === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessage fetch succeeded.',
                    data: threadMessages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessage fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadMessage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessages()
        .updateThreadMessage(req)
        .then((threadMessages: any) => {
            if (threadMessages === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessage update succeeded.',
                    data: threadMessages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessage update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadMessage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessages()
        .createThreadMessage(req)
        .then((threadMessages: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessage creation succeeded.',
                data: threadMessages
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessage creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadMessage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessages()
        .patchThreadMessage(req)
        .then((threadMessages: any) => {
            if (threadMessages === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessage patch succeeded.',
                    data: threadMessages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessage patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadMessage = (req: any, res: any) => {
    return new ThreadMessages()
        .deleteThreadMessage(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessage delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessage delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadMessages = (req: any, res: any) => {
    return new ThreadMessages()
        .getThreadMessages(req)
        .then((threadMessages: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessages fetch succeeded.',
                data: threadMessages
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessages fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
