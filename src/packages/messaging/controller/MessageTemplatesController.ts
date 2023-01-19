import { MessageTemplates } from '../model/messageTemplates';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getMessageTemplate = (req: any, res: any) => {
    return new MessageTemplates()
        .getMessageTemplate(req)
        .then((messageTemplates: any) => {
            if (messageTemplates === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplate reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplate fetch succeeded.',
                    data: messageTemplates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplate fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMessageTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplate creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplates()
        .updateMessageTemplate(req)
        .then((messageTemplates: any) => {
            if (messageTemplates === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplate reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplate update succeeded.',
                    data: messageTemplates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplate update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createMessageTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplate creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplates()
        .createMessageTemplate(req)
        .then((messageTemplates: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageTemplate creation succeeded.',
                data: messageTemplates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplate creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMessageTemplate = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplate creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplates()
        .patchMessageTemplate(req)
        .then((messageTemplates: any) => {
            if (messageTemplates === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplate reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplate patch succeeded.',
                    data: messageTemplates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplate patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMessageTemplate = (req: any, res: any) => {
    return new MessageTemplates()
        .deleteMessageTemplate(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplate reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplate delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplate delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMessageTemplates = (req: any, res: any) => {
    return new MessageTemplates()
        .getMessageTemplates(req)
        .then((messageTemplates: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageTemplates fetch succeeded.',
                data: messageTemplates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplates fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
