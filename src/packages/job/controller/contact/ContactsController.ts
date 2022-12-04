import { Contacts } from '../../model/contacts/contacts';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createContact = (req: any, res: any) => {
    return new Contacts()
        .createContact(req)
        .then((contact: any) => {
            res.status(200).send({
                success: true,
                message: 'Contact creation succeeded.',
                data: contact
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contact creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateContact = (req: any, res: any) => {
    return new Contacts()
        .updateContact(req)
        .then((contact: any) => {
            if (contact === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contact update succeeded.',
                    data: contact
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contact update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchContact = (req: any, res: any) => {
    return new Contacts()
        .patchContact(req)
        .then((contact: any) => {
            if (contact === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contact patch succeeded.',
                    data: contact
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contact patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getContacts = (req: any, res: any) => {
    return new Contacts()
        .getContacts(req)
        .then((contacts: any) => {
            res.status(200).send({
                success: true,
                message: 'Contacts fetch succeeded.',
                data: contacts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contacts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getContact = (req: any, res: any) => {
    return new Contacts()
        .getContact(req)
        .then((contact: any) => {
            if (contact === null) {
                res.status(404).send({
                    success: false,
                    message: 'Contact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contact fetch succeeded.',
                    data: contact
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contact fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteContact = (req: any, res: any) => {
    return new Contacts()
        .deleteContact(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Contact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Contact delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Contact delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
