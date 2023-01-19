import { MessageRecipientGroups } from '../model/messageRecipientGroups';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getMessageRecipientGroup = (req: any, res: any) => {
    return new MessageRecipientGroups()
        .getMessageRecipientGroup(req)
        .then((messageRecipientGroups: any) => {
            if (messageRecipientGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroup fetch succeeded.',
                    data: messageRecipientGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroup fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMessageRecipientGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageRecipientGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageRecipientGroups()
        .updateMessageRecipientGroup(req)
        .then((messageRecipientGroups: any) => {
            if (messageRecipientGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroup update succeeded.',
                    data: messageRecipientGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroup update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createMessageRecipientGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageRecipientGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageRecipientGroups()
        .createMessageRecipientGroup(req)
        .then((messageRecipientGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageRecipientGroup creation succeeded.',
                data: messageRecipientGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroup creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMessageRecipientGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageRecipientGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageRecipientGroups()
        .patchMessageRecipientGroup(req)
        .then((messageRecipientGroups: any) => {
            if (messageRecipientGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroup patch succeeded.',
                    data: messageRecipientGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroup patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMessageRecipientGroup = (req: any, res: any) => {
    return new MessageRecipientGroups()
        .deleteMessageRecipientGroup(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroup delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroup delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMessageRecipientGroups = (req: any, res: any) => {
    return new MessageRecipientGroups()
        .getMessageRecipientGroups(req)
        .then((messageRecipientGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageRecipientGroups fetch succeeded.',
                data: messageRecipientGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroups fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
