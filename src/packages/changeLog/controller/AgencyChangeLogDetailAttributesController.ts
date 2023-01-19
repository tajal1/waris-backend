import { AgencyChangeLogDetailAttributes } from '../model/agencyChangeLogDetailAttributes';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyChangeLogDetailAttribute = (req: any, res: any) => {
    return new AgencyChangeLogDetailAttributes()
        .getAgencyChangeLogDetailAttribute(req)
        .then((agencyChangeLogDetailAttributes: any) => {
            if (agencyChangeLogDetailAttributes === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetailAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetailAttribute fetch succeeded.',
                    data: agencyChangeLogDetailAttributes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttribute fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyChangeLogDetailAttribute = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetailAttribute creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetailAttributes()
        .updateAgencyChangeLogDetailAttribute(req)
        .then((agencyChangeLogDetailAttributes: any) => {
            if (agencyChangeLogDetailAttributes === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetailAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetailAttribute update succeeded.',
                    data: agencyChangeLogDetailAttributes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttribute update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyChangeLogDetailAttribute = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetailAttribute creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetailAttributes()
        .createAgencyChangeLogDetailAttribute(req)
        .then((agencyChangeLogDetailAttributes: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLogDetailAttribute creation succeeded.',
                data: agencyChangeLogDetailAttributes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttribute creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyChangeLogDetailAttribute = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetailAttribute creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetailAttributes()
        .patchAgencyChangeLogDetailAttribute(req)
        .then((agencyChangeLogDetailAttributes: any) => {
            if (agencyChangeLogDetailAttributes === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetailAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetailAttribute patch succeeded.',
                    data: agencyChangeLogDetailAttributes
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttribute patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyChangeLogDetailAttribute = (req: any, res: any) => {
    return new AgencyChangeLogDetailAttributes()
        .deleteAgencyChangeLogDetailAttribute(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetailAttribute reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetailAttribute delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttribute delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyChangeLogDetailAttributes = (req: any, res: any) => {
    return new AgencyChangeLogDetailAttributes()
        .getAgencyChangeLogDetailAttributes(req)
        .then((agencyChangeLogDetailAttributes: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLogDetailAttributes fetch succeeded.',
                data: agencyChangeLogDetailAttributes
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetailAttributes fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
