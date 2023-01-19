import { PartnerAccountRoles } from '../model/partnerAccountRoles';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountRole = (req: any, res: any) => {
    return new PartnerAccountRoles()
        .getPartnerAccountRole(req)
        .then((partnerAccountRoles: any) => {
            if (partnerAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountRole fetch succeeded.',
                    data: partnerAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountRoles()
        .updatePartnerAccountRole(req)
        .then((partnerAccountRoles: any) => {
            if (partnerAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountRole update succeeded.',
                    data: partnerAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountRoles()
        .createPartnerAccountRole(req)
        .then((partnerAccountRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountRole creation succeeded.',
                data: partnerAccountRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountRoles()
        .patchPartnerAccountRole(req)
        .then((partnerAccountRoles: any) => {
            if (partnerAccountRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountRole patch succeeded.',
                    data: partnerAccountRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountRole = (req: any, res: any) => {
    return new PartnerAccountRoles()
        .deletePartnerAccountRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountRoles = (req: any, res: any) => {
    return new PartnerAccountRoles()
        .getPartnerAccountRoles(req)
        .then((partnerAccountRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountRoles fetch succeeded.',
                data: partnerAccountRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
