import { PermissionGroupTables } from '../model/permissionGroupTables';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPermissionGroupTable = (req: any, res: any) => {
    return new PermissionGroupTables()
        .getPermissionGroupTable(req)
        .then((permissionGroupTables: any) => {
            if (permissionGroupTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupTable fetch succeeded.',
                    data: permissionGroupTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTable fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePermissionGroupTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupTables()
        .updatePermissionGroupTable(req)
        .then((permissionGroupTables: any) => {
            if (permissionGroupTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupTable update succeeded.',
                    data: permissionGroupTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTable update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPermissionGroupTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupTables()
        .createPermissionGroupTable(req)
        .then((permissionGroupTables: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroupTable creation succeeded.',
                data: permissionGroupTables
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTable creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPermissionGroupTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupTables()
        .patchPermissionGroupTable(req)
        .then((permissionGroupTables: any) => {
            if (permissionGroupTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupTable patch succeeded.',
                    data: permissionGroupTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTable patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePermissionGroupTable = (req: any, res: any) => {
    return new PermissionGroupTables()
        .deletePermissionGroupTable(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupTable delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTable delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPermissionGroupTables = (req: any, res: any) => {
    return new PermissionGroupTables()
        .getPermissionGroupTables(req)
        .then((permissionGroupTables: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroupTables fetch succeeded.',
                data: permissionGroupTables
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupTables fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
