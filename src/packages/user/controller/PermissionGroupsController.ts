import { PermissionGroups } from '../model/permissionGroups';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPermissionGroup = (req: any, res: any) => {
    return new PermissionGroups()
        .getPermissionGroup(req)
        .then((permissionGroups: any) => {
            if (permissionGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroup fetch succeeded.',
                    data: permissionGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroup fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePermissionGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroups()
        .updatePermissionGroup(req)
        .then((permissionGroups: any) => {
            if (permissionGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroup update succeeded.',
                    data: permissionGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroup update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPermissionGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroups()
        .createPermissionGroup(req)
        .then((permissionGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroup creation succeeded.',
                data: permissionGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroup creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPermissionGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroups()
        .patchPermissionGroup(req)
        .then((permissionGroups: any) => {
            if (permissionGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroup patch succeeded.',
                    data: permissionGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroup patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePermissionGroup = (req: any, res: any) => {
    return new PermissionGroups()
        .deletePermissionGroup(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroup delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroup delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPermissionGroups = (req: any, res: any) => {
    return new PermissionGroups()
        .getPermissionGroups(req)
        .then((permissionGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroups fetch succeeded.',
                data: permissionGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroups fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
