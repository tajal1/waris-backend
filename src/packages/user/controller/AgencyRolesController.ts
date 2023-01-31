import AgencyRoles from '../model/agencyRoles';
import { ErrorHttpResponse } from '../../../private-modules/error/errorHttpResponse.service';
export const getAgencyRole = (req: any, res: any) => {
    return new AgencyRoles()
        .getAgencyRole(req)
        .then((agencyRoles: any) => {
            if (agencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRole fetch succeeded.',
                    data: agencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRole fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRoles()
        .updateAgencyRole(req)
        .then((agencyRoles: any) => {
            if (agencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRole update succeeded.',
                    data: agencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRole update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRoles()
        .createAgencyRole(req)
        .then((agencyRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyRole creation succeeded.',
                data: agencyRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRole creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyRole = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyRole creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyRoles()
        .patchAgencyRole(req)
        .then((agencyRoles: any) => {
            if (agencyRoles === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRole patch succeeded.',
                    data: agencyRoles
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRole patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyRole = (req: any, res: any) => {
    return new AgencyRoles()
        .deleteAgencyRole(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyRole reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyRole delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRole delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyRoles = (req: any, res: any) => {
    return new AgencyRoles()
        .getAgencyRoles(req)
        .then((agencyRoles: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyRoles fetch succeeded.',
                data: agencyRoles
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyRoles fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
