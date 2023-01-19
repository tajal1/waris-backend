import { AgencyJobProgressStages } from '../model/agencyJobProgressStages';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyJobProgressStage = (req: any, res: any) => {
    return new AgencyJobProgressStages()
        .getAgencyJobProgressStage(req)
        .then((agencyJobProgressStages: any) => {
            if (agencyJobProgressStages === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStage fetch succeeded.',
                    data: agencyJobProgressStages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStage fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobProgressStage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStages()
        .updateAgencyJobProgressStage(req)
        .then((agencyJobProgressStages: any) => {
            if (agencyJobProgressStages === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStage update succeeded.',
                    data: agencyJobProgressStages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStage update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyJobProgressStage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStages()
        .createAgencyJobProgressStage(req)
        .then((agencyJobProgressStages: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobProgressStage creation succeeded.',
                data: agencyJobProgressStages
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStage creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobProgressStage = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStage creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStages()
        .patchAgencyJobProgressStage(req)
        .then((agencyJobProgressStages: any) => {
            if (agencyJobProgressStages === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStage patch succeeded.',
                    data: agencyJobProgressStages
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStage patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobProgressStage = (req: any, res: any) => {
    return new AgencyJobProgressStages()
        .deleteAgencyJobProgressStage(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStage reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStage delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStage delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobProgressStages = (req: any, res: any) => {
    return new AgencyJobProgressStages()
        .getAgencyJobProgressStages(req)
        .then((agencyJobProgressStages: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobProgressStages fetch succeeded.',
                data: agencyJobProgressStages
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStages fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
