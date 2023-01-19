import { MessageTemplateAccessRoles } from '../model/messageTemplateAccessRoles';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getMessageTemplateAccessRole = (req: any, res: any) => {
    return new MessageTemplateAccessRoles()
        .getMessageTemplateAccessRole(req)
        .then((messageTemplateAccessRoles: any) => {
            if (messageTemplateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplateAccessRole fetch succeeded.',
                    data: messageTemplateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMessageTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplateAccessRoles()
        .updateMessageTemplateAccessRole(req)
        .then((messageTemplateAccessRoles: any) => {
            if (messageTemplateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplateAccessRole update succeeded.',
                    data: messageTemplateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createMessageTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplateAccessRoles()
        .createMessageTemplateAccessRole(req)
        .then((messageTemplateAccessRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageTemplateAccessRole creation succeeded.',
                data: messageTemplateAccessRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMessageTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'MessageTemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new MessageTemplateAccessRoles()
        .patchMessageTemplateAccessRole(req)
        .then((messageTemplateAccessRoles: any) => {
            if (messageTemplateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplateAccessRole patch succeeded.',
                    data: messageTemplateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMessageTemplateAccessRole = (req: any, res: any) => {
    return new MessageTemplateAccessRoles()
        .deleteMessageTemplateAccessRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MessageTemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageTemplateAccessRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMessageTemplateAccessRoles = (req: any, res: any) => {
    return new MessageTemplateAccessRoles()
        .getMessageTemplateAccessRoles(req)
        .then((messageTemplateAccessRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageTemplateAccessRoles fetch succeeded.',
                data: messageTemplateAccessRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageTemplateAccessRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
