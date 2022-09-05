import { MessageRecipientGroupReceivers } from '../../model/messageRecipientGroupReceivers/messageRecipientGroupReceivers';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createMessageRecipientGroupReceiver = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .createMessageRecipientGroupReceiver(req)
        .then((messageRecipientGroupReceiver: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageRecipientGroupReceiver creation succeeded.',
                data: messageRecipientGroupReceiver
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceiver creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateMessageRecipientGroupReceiver = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .updateMessageRecipientGroupReceiver(req)
        .then((messageRecipientGroupReceiver: any) => {
            if (messageRecipientGroupReceiver === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroupReceiver reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroupReceiver update succeeded.',
                    data: messageRecipientGroupReceiver
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceiver update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchMessageRecipientGroupReceiver = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .patchMessageRecipientGroupReceiver(req)
        .then((messageRecipientGroupReceiver: any) => {
            if (messageRecipientGroupReceiver === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroupReceiver reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroupReceiver patch succeeded.',
                    data: messageRecipientGroupReceiver
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceiver patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getMessageRecipientGroupReceivers = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .getMessageRecipientGroupReceivers(req)
        .then((messageRecipientGroupReceivers: any) => {
            res.status(200).send({
                success: true,
                message: 'MessageRecipientGroupReceivers fetch succeeded.',
                data: messageRecipientGroupReceivers
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceivers fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getMessageRecipientGroupReceiver = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .getMessageRecipientGroupReceiver(req)
        .then((messageRecipientGroupReceiver: any) => {
            if (messageRecipientGroupReceiver === null) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroupReceiver reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroupReceiver fetch succeeded.',
                    data: messageRecipientGroupReceiver
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceiver fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteMessageRecipientGroupReceiver = (req: any, res: any) => {
    return new MessageRecipientGroupReceivers()
        .deleteMessageRecipientGroupReceiver(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'MessageRecipientGroupReceiver reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'MessageRecipientGroupReceiver delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'MessageRecipientGroupReceiver delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
