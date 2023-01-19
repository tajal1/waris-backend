import { AgencyChangeLogs } from '../model/agencyChangeLogs';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyChangeLog = (req: any, res: any) => {
    return new AgencyChangeLogs()
        .getAgencyChangeLog(req)
        .then((agencyChangeLogs: any) => {
            if (agencyChangeLogs === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLog reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLog fetch succeeded.',
                    data: agencyChangeLogs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLog fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyChangeLog = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLog creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogs()
        .updateAgencyChangeLog(req)
        .then((agencyChangeLogs: any) => {
            if (agencyChangeLogs === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLog reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLog update succeeded.',
                    data: agencyChangeLogs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLog update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyChangeLog = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLog creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogs()
        .createAgencyChangeLog(req)
        .then((agencyChangeLogs: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLog creation succeeded.',
                data: agencyChangeLogs
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLog creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyChangeLog = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLog creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogs()
        .patchAgencyChangeLog(req)
        .then((agencyChangeLogs: any) => {
            if (agencyChangeLogs === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLog reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLog patch succeeded.',
                    data: agencyChangeLogs
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLog patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyChangeLog = (req: any, res: any) => {
    return new AgencyChangeLogs()
        .deleteAgencyChangeLog(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLog reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLog delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLog delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyChangeLogs = (req: any, res: any) => {
    return new AgencyChangeLogs()
        .getAgencyChangeLogs(req)
        .then((agencyChangeLogs: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLogs fetch succeeded.',
                data: agencyChangeLogs
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogs fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
