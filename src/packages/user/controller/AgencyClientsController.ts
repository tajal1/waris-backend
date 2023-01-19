import { AgencyClients } from '../model/agencyClients';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyClient = (req: any, res: any) => {
    return new AgencyClients()
        .getAgencyClient(req)
        .then((agencyClients: any) => {
            if (agencyClients === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClient reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClient fetch succeeded.',
                    data: agencyClients
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClient fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyClient = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClient creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClients()
        .updateAgencyClient(req)
        .then((agencyClients: any) => {
            if (agencyClients === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClient reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClient update succeeded.',
                    data: agencyClients
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClient update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyClient = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClient creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClients()
        .createAgencyClient(req)
        .then((agencyClients: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClient creation succeeded.',
                data: agencyClients
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClient creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyClient = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClient creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClients()
        .patchAgencyClient(req)
        .then((agencyClients: any) => {
            if (agencyClients === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClient reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClient patch succeeded.',
                    data: agencyClients
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClient patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyClient = (req: any, res: any) => {
    return new AgencyClients()
        .deleteAgencyClient(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClient reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClient delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClient delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyClients = (req: any, res: any) => {
    return new AgencyClients()
        .getAgencyClients(req)
        .then((agencyClients: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClients fetch succeeded.',
                data: agencyClients
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClients fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
