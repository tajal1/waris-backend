import { AgencyJobProgressStageStates } from '../model/agencyJobProgressStageStates';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyJobProgressStageState = (req: any, res: any) => {
    return new AgencyJobProgressStageStates()
        .getAgencyJobProgressStageState(req)
        .then((agencyJobProgressStageStates: any) => {
            if (agencyJobProgressStageStates === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStageState reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStageState fetch succeeded.',
                    data: agencyJobProgressStageStates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageState fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobProgressStageState = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStageState creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStageStates()
        .updateAgencyJobProgressStageState(req)
        .then((agencyJobProgressStageStates: any) => {
            if (agencyJobProgressStageStates === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStageState reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStageState update succeeded.',
                    data: agencyJobProgressStageStates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageState update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyJobProgressStageState = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStageState creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStageStates()
        .createAgencyJobProgressStageState(req)
        .then((agencyJobProgressStageStates: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobProgressStageState creation succeeded.',
                data: agencyJobProgressStageStates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageState creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobProgressStageState = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobProgressStageState creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobProgressStageStates()
        .patchAgencyJobProgressStageState(req)
        .then((agencyJobProgressStageStates: any) => {
            if (agencyJobProgressStageStates === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStageState reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStageState patch succeeded.',
                    data: agencyJobProgressStageStates
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageState patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobProgressStageState = (req: any, res: any) => {
    return new AgencyJobProgressStageStates()
        .deleteAgencyJobProgressStageState(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobProgressStageState reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobProgressStageState delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageState delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobProgressStageStates = (req: any, res: any) => {
    return new AgencyJobProgressStageStates()
        .getAgencyJobProgressStageStates(req)
        .then((agencyJobProgressStageStates: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobProgressStageStates fetch succeeded.',
                data: agencyJobProgressStageStates
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobProgressStageStates fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
