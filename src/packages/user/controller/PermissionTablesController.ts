import { PermissionTables } from '../model/permissionTables';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .getPermissionTable(req)
        .then((permissionTables: any) => {
            if (permissionTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable fetch succeeded.',
                    data: permissionTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTable fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePermissionTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionTables()
        .updatePermissionTable(req)
        .then((permissionTables: any) => {
            if (permissionTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable update succeeded.',
                    data: permissionTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTable update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPermissionTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionTables()
        .createPermissionTable(req)
        .then((permissionTables: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionTable creation succeeded.',
                data: permissionTables
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTable creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPermissionTable = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionTable creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionTables()
        .patchPermissionTable(req)
        .then((permissionTables: any) => {
            if (permissionTables === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable patch succeeded.',
                    data: permissionTables
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTable patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .deletePermissionTable(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTable delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPermissionTables = (req: any, res: any) => {
    return new PermissionTables()
        .getPermissionTables(req)
        .then((permissionTables: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionTables fetch succeeded.',
                data: permissionTables
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionTables fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
