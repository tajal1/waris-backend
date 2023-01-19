import { ThreadMessageNotifications } from '../model/threadMessageNotifications';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getThreadMessageNotification = (req: any, res: any) => {
    return new ThreadMessageNotifications()
        .getThreadMessageNotification(req)
        .then((threadMessageNotifications: any) => {
            if (threadMessageNotifications === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageNotification reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageNotification fetch succeeded.',
                    data: threadMessageNotifications
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotification fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateThreadMessageNotification = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageNotification creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageNotifications()
        .updateThreadMessageNotification(req)
        .then((threadMessageNotifications: any) => {
            if (threadMessageNotifications === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageNotification reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageNotification update succeeded.',
                    data: threadMessageNotifications
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotification update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createThreadMessageNotification = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageNotification creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageNotifications()
        .createThreadMessageNotification(req)
        .then((threadMessageNotifications: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageNotification creation succeeded.',
                data: threadMessageNotifications
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotification creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchThreadMessageNotification = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'ThreadMessageNotification creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new ThreadMessageNotifications()
        .patchThreadMessageNotification(req)
        .then((threadMessageNotifications: any) => {
            if (threadMessageNotifications === null) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageNotification reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageNotification patch succeeded.',
                    data: threadMessageNotifications
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotification patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteThreadMessageNotification = (req: any, res: any) => {
    return new ThreadMessageNotifications()
        .deleteThreadMessageNotification(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'ThreadMessageNotification reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'ThreadMessageNotification delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotification delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getThreadMessageNotifications = (req: any, res: any) => {
    return new ThreadMessageNotifications()
        .getThreadMessageNotifications(req)
        .then((threadMessageNotifications: any) => {
            res.status(200).send({
                success: true,
                message: 'ThreadMessageNotifications fetch succeeded.',
                data: threadMessageNotifications
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'ThreadMessageNotifications fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
