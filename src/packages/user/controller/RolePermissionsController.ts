import { RolePermissions } from '../model/rolePermissions';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getRolePermission = (req: any, res: any) => {
    return new RolePermissions()
        .getRolePermission(req)
        .then((rolePermissions: any) => {
            if (rolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'RolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'RolePermission fetch succeeded.',
                    data: rolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermission fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'RolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new RolePermissions()
        .updateRolePermission(req)
        .then((rolePermissions: any) => {
            if (rolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'RolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'RolePermission update succeeded.',
                    data: rolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermission update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'RolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new RolePermissions()
        .createRolePermission(req)
        .then((rolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'RolePermission creation succeeded.',
                data: rolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermission creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'RolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new RolePermissions()
        .patchRolePermission(req)
        .then((rolePermissions: any) => {
            if (rolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'RolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'RolePermission patch succeeded.',
                    data: rolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermission patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteRolePermission = (req: any, res: any) => {
    return new RolePermissions()
        .deleteRolePermission(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'RolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'RolePermission delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermission delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getRolePermissions = (req: any, res: any) => {
    return new RolePermissions()
        .getRolePermissions(req)
        .then((rolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'RolePermissions fetch succeeded.',
                data: rolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'RolePermissions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
