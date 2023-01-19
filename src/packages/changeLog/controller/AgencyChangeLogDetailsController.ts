import { AgencyChangeLogDetails } from '../model/agencyChangeLogDetails';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyChangeLogDetail = (req: any, res: any) => {
    return new AgencyChangeLogDetails()
        .getAgencyChangeLogDetail(req)
        .then((agencyChangeLogDetails: any) => {
            if (agencyChangeLogDetails === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetail fetch succeeded.',
                    data: agencyChangeLogDetails
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetail fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyChangeLogDetail = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetail creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetails()
        .updateAgencyChangeLogDetail(req)
        .then((agencyChangeLogDetails: any) => {
            if (agencyChangeLogDetails === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetail update succeeded.',
                    data: agencyChangeLogDetails
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetail update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyChangeLogDetail = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetail creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetails()
        .createAgencyChangeLogDetail(req)
        .then((agencyChangeLogDetails: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLogDetail creation succeeded.',
                data: agencyChangeLogDetails
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetail creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyChangeLogDetail = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyChangeLogDetail creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyChangeLogDetails()
        .patchAgencyChangeLogDetail(req)
        .then((agencyChangeLogDetails: any) => {
            if (agencyChangeLogDetails === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetail patch succeeded.',
                    data: agencyChangeLogDetails
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetail patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyChangeLogDetail = (req: any, res: any) => {
    return new AgencyChangeLogDetails()
        .deleteAgencyChangeLogDetail(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyChangeLogDetail reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyChangeLogDetail delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetail delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyChangeLogDetails = (req: any, res: any) => {
    return new AgencyChangeLogDetails()
        .getAgencyChangeLogDetails(req)
        .then((agencyChangeLogDetails: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyChangeLogDetails fetch succeeded.',
                data: agencyChangeLogDetails
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyChangeLogDetails fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
