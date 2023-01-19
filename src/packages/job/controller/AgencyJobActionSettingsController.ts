import { AgencyJobActionSettings } from '../model/agencyJobActionSettings';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyJobActionSetting = (req: any, res: any) => {
    return new AgencyJobActionSettings()
        .getAgencyJobActionSetting(req)
        .then((agencyJobActionSettings: any) => {
            if (agencyJobActionSettings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSetting fetch succeeded.',
                    data: agencyJobActionSettings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSetting fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobActionSetting = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSetting creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettings()
        .updateAgencyJobActionSetting(req)
        .then((agencyJobActionSettings: any) => {
            if (agencyJobActionSettings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSetting update succeeded.',
                    data: agencyJobActionSettings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSetting update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyJobActionSetting = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSetting creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettings()
        .createAgencyJobActionSetting(req)
        .then((agencyJobActionSettings: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSetting creation succeeded.',
                data: agencyJobActionSettings
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSetting creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobActionSetting = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSetting creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettings()
        .patchAgencyJobActionSetting(req)
        .then((agencyJobActionSettings: any) => {
            if (agencyJobActionSettings === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSetting patch succeeded.',
                    data: agencyJobActionSettings
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSetting patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobActionSetting = (req: any, res: any) => {
    return new AgencyJobActionSettings()
        .deleteAgencyJobActionSetting(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSetting delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSetting delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobActionSettings = (req: any, res: any) => {
    return new AgencyJobActionSettings()
        .getAgencyJobActionSettings(req)
        .then((agencyJobActionSettings: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettings fetch succeeded.',
                data: agencyJobActionSettings
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettings fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
