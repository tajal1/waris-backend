import { AgencyJobActionSettingPermissionAgencyRoles } from '../model/agencyJobActionSettingPermissionAgencyRoles';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new AgencyJobActionSettingPermissionAgencyRoles()
        .getAgencyJobActionSettingPermissionAgencyRole(req)
        .then((agencyJobActionSettingPermissionAgencyRoles: any) => {
            if (agencyJobActionSettingPermissionAgencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingPermissionAgencyRole fetch succeeded.',
                    data: agencyJobActionSettingPermissionAgencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingPermissionAgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingPermissionAgencyRoles()
        .updateAgencyJobActionSettingPermissionAgencyRole(req)
        .then((agencyJobActionSettingPermissionAgencyRoles: any) => {
            if (agencyJobActionSettingPermissionAgencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingPermissionAgencyRole update succeeded.',
                    data: agencyJobActionSettingPermissionAgencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingPermissionAgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingPermissionAgencyRoles()
        .createAgencyJobActionSettingPermissionAgencyRole(req)
        .then((agencyJobActionSettingPermissionAgencyRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingPermissionAgencyRole creation succeeded.',
                data: agencyJobActionSettingPermissionAgencyRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingPermissionAgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingPermissionAgencyRoles()
        .patchAgencyJobActionSettingPermissionAgencyRole(req)
        .then((agencyJobActionSettingPermissionAgencyRoles: any) => {
            if (agencyJobActionSettingPermissionAgencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingPermissionAgencyRole patch succeeded.',
                    data: agencyJobActionSettingPermissionAgencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobActionSettingPermissionAgencyRole = (req: any, res: any) => {
    return new AgencyJobActionSettingPermissionAgencyRoles()
        .deleteAgencyJobActionSettingPermissionAgencyRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingPermissionAgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingPermissionAgencyRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobActionSettingPermissionAgencyRoles = (req: any, res: any) => {
    return new AgencyJobActionSettingPermissionAgencyRoles()
        .getAgencyJobActionSettingPermissionAgencyRoles(req)
        .then((agencyJobActionSettingPermissionAgencyRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingPermissionAgencyRoles fetch succeeded.',
                data: agencyJobActionSettingPermissionAgencyRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingPermissionAgencyRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
