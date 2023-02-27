import PermissionGroupResources from '../model/permissionGroupResources';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getPermissionGroupResource = (req: any, res: any) => {
    return new PermissionGroupResources()
        .getPermissionGroupResource(req)
        .then((permissionGroupResources: any) => {
            if (permissionGroupResources === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupResource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupResource fetch succeeded.',
                    data: permissionGroupResources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResource fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePermissionGroupResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupResource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupResources()
        .updatePermissionGroupResource(req)
        .then((permissionGroupResources: any) => {
            if (permissionGroupResources === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupResource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupResource update succeeded.',
                    data: permissionGroupResources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResource update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPermissionGroupResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupResource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupResources()
        .createPermissionGroupResource(req)
        .then((permissionGroupResources: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroupResource creation succeeded.',
                data: permissionGroupResources
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResource creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPermissionGroupResource = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PermissionGroupResource creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PermissionGroupResources()
        .patchPermissionGroupResource(req)
        .then((permissionGroupResources: any) => {
            if (permissionGroupResources === null) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupResource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupResource patch succeeded.',
                    data: permissionGroupResources
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResource patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePermissionGroupResource = (req: any, res: any) => {
    return new PermissionGroupResources()
        .deletePermissionGroupResource(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PermissionGroupResource reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PermissionGroupResource delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResource delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPermissionGroupResources = (req: any, res: any) => {
    return new PermissionGroupResources()
        .getPermissionGroupResources(req)
        .then((permissionGroupResources: any) => {
            res.status(200).send({
                success: true,
                message: 'PermissionGroupResources fetch succeeded.',
                data: permissionGroupResources
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PermissionGroupResources fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
