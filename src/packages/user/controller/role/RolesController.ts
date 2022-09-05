import { Roles } from '../../model/roles/roles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createRole = (req: any, res: any) => {
    return new Roles()
        .createRole(req)
        .then((role: any) => {
            res.status(200).send({
                success: true,
                message: 'Role creation succeeded.',
                data: role
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Role creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateRole = (req: any, res: any) => {
    return new Roles()
        .updateRole(req)
        .then((role: any) => {
            if (role === null) {
                res.status(404).send({
                    success: false,
                    message: 'Role reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Role update succeeded.',
                    data: role
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Role update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchRole = (req: any, res: any) => {
    return new Roles()
        .patchRole(req)
        .then((role: any) => {
            if (role === null) {
                res.status(404).send({
                    success: false,
                    message: 'Role reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Role patch succeeded.',
                    data: role
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Role patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getRoles = (req: any, res: any) => {
    return new Roles()
        .getRoles(req)
        .then((roles: any) => {
            res.status(200).send({
                success: true,
                message: 'Roles fetch succeeded.',
                data: roles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Roles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getRole = (req: any, res: any) => {
    return new Roles()
        .getRole(req)
        .then((role: any) => {
            if (role === null) {
                res.status(404).send({
                    success: false,
                    message: 'Role reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Role fetch succeeded.',
                    data: role
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Role fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteRole = (req: any, res: any) => {
    return new Roles()
        .deleteRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'Role reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'Role delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'Role delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
