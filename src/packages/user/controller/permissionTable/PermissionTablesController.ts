import { PermissionTables } from '../../model/permissionTables/permissionTables';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createPermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .createPermissionTable(req)
        .then((permissionTable: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionTable creation succeeded.',
                data: permissionTable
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
export const updatePermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .updatePermissionTable(req)
        .then((permissionTable: any) => {
            if (permissionTable === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable update succeeded.',
                    data: permissionTable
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
export const patchPermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .patchPermissionTable(req)
        .then((permissionTable: any) => {
            if (permissionTable === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable patch succeeded.',
                    data: permissionTable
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

export const getPermissionTable = (req: any, res: any) => {
    return new PermissionTables()
        .getPermissionTable(req)
        .then((permissionTable: any) => {
            if (permissionTable === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionTable reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionTable fetch succeeded.',
                    data: permissionTable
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
