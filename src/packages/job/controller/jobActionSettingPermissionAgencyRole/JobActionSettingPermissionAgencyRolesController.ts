import { JobActionSettingPermissionAgencyRoles } from '../../model/jobActionSettingPermissionAgencyRoles/jobActionSettingPermissionAgencyRoles';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .createJobActionSettingPermissionAgencyRole(req)
        .then((jobActionSettingPermissionAgencyRole: any) => {
            res.status(200).send({
                success: true,
                message: 'JobActionSettingPermissionAgencyRole creation succeeded.',
                data: jobActionSettingPermissionAgencyRole
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .updateJobActionSettingPermissionAgencyRole(req)
        .then((jobActionSettingPermissionAgencyRole: any) => {
            if (jobActionSettingPermissionAgencyRole === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobActionSettingPermissionAgencyRole update succeeded.',
                    data: jobActionSettingPermissionAgencyRole
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .patchJobActionSettingPermissionAgencyRole(req)
        .then((jobActionSettingPermissionAgencyRole: any) => {
            if (jobActionSettingPermissionAgencyRole === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobActionSettingPermissionAgencyRole patch succeeded.',
                    data: jobActionSettingPermissionAgencyRole
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getJobActionSettingPermissionAgencyRoles = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .getJobActionSettingPermissionAgencyRoles(req)
        .then((jobActionSettingPermissionAgencyRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'JobActionSettingPermissionAgencyRoles fetch succeeded.',
                data: jobActionSettingPermissionAgencyRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .getJobActionSettingPermissionAgencyRole(req)
        .then((jobActionSettingPermissionAgencyRole: any) => {
            if (jobActionSettingPermissionAgencyRole === null) {
                res.status(404).send({
                    success: false,
                    message: 'JobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobActionSettingPermissionAgencyRole fetch succeeded.',
                    data: jobActionSettingPermissionAgencyRole
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new JobActionSettingPermissionAgencyRoles()
        .deleteJobActionSettingPermissionAgencyRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'JobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'JobActionSettingPermissionAgencyRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'JobActionSettingPermissionAgencyRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
