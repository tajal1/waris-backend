import { AgencyRolePermissions } from '../model/agencyRolePermissions';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyRolePermission = (req: any, res: any) => {
    return new AgencyRolePermissions()
        .getAgencyRolePermission(req)
        .then((agencyRolePermissions: any) => {
            if (agencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRolePermission fetch succeeded.',
                    data: agencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermission fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRolePermissions()
        .updateAgencyRolePermission(req)
        .then((agencyRolePermissions: any) => {
            if (agencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRolePermission update succeeded.',
                    data: agencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermission update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRolePermissions()
        .createAgencyRolePermission(req)
        .then((agencyRolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyRolePermission creation succeeded.',
                data: agencyRolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermission creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyRolePermission = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRolePermission creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRolePermissions()
        .patchAgencyRolePermission(req)
        .then((agencyRolePermissions: any) => {
            if (agencyRolePermissions === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRolePermission patch succeeded.',
                    data: agencyRolePermissions
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermission patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyRolePermission = (req: any, res: any) => {
    return new AgencyRolePermissions()
        .deleteAgencyRolePermission(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRolePermission reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRolePermission delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermission delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyRolePermissions = (req: any, res: any) => {
    return new AgencyRolePermissions()
        .getAgencyRolePermissions(req)
        .then((agencyRolePermissions: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyRolePermissions fetch succeeded.',
                data: agencyRolePermissions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRolePermissions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
