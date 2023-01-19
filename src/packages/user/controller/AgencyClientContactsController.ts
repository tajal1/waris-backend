import { AgencyClientContacts } from '../model/agencyClientContacts';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyClientContact = (req: any, res: any) => {
    return new AgencyClientContacts()
        .getAgencyClientContact(req)
        .then((agencyClientContacts: any) => {
            if (agencyClientContacts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContact fetch succeeded.',
                    data: agencyClientContacts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContact fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyClientContact = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContact creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContacts()
        .updateAgencyClientContact(req)
        .then((agencyClientContacts: any) => {
            if (agencyClientContacts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContact update succeeded.',
                    data: agencyClientContacts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContact update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyClientContact = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContact creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContacts()
        .createAgencyClientContact(req)
        .then((agencyClientContacts: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientContact creation succeeded.',
                data: agencyClientContacts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContact creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyClientContact = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContact creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContacts()
        .patchAgencyClientContact(req)
        .then((agencyClientContacts: any) => {
            if (agencyClientContacts === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContact patch succeeded.',
                    data: agencyClientContacts
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContact patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyClientContact = (req: any, res: any) => {
    return new AgencyClientContacts()
        .deleteAgencyClientContact(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContact reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContact delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContact delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyClientContacts = (req: any, res: any) => {
    return new AgencyClientContacts()
        .getAgencyClientContacts(req)
        .then((agencyClientContacts: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientContacts fetch succeeded.',
                data: agencyClientContacts
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContacts fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
