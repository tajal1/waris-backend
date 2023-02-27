import TemplateAccessRoles from '../model/templateAccessRoles';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getTemplateAccessRole = (req: any, res: any) => {
    return new TemplateAccessRoles()
        .getTemplateAccessRole(req)
        .then((templateAccessRoles: any) => {
            if (templateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAccessRole fetch succeeded.',
                    data: templateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAccessRoles()
        .updateTemplateAccessRole(req)
        .then((templateAccessRoles: any) => {
            if (templateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAccessRole update succeeded.',
                    data: templateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAccessRoles()
        .createTemplateAccessRole(req)
        .then((templateAccessRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'TemplateAccessRole creation succeeded.',
                data: templateAccessRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchTemplateAccessRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'TemplateAccessRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new TemplateAccessRoles()
        .patchTemplateAccessRole(req)
        .then((templateAccessRoles: any) => {
            if (templateAccessRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAccessRole patch succeeded.',
                    data: templateAccessRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteTemplateAccessRole = (req: any, res: any) => {
    return new TemplateAccessRoles()
        .deleteTemplateAccessRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'TemplateAccessRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'TemplateAccessRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getTemplateAccessRoles = (req: any, res: any) => {
    return new TemplateAccessRoles()
        .getTemplateAccessRoles(req)
        .then((templateAccessRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'TemplateAccessRoles fetch succeeded.',
                data: templateAccessRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'TemplateAccessRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
