import { AgencyJobActionSettingGroups } from '../model/agencyJobActionSettingGroups';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyJobActionSettingGroup = (req: any, res: any) => {
    return new AgencyJobActionSettingGroups()
        .getAgencyJobActionSettingGroup(req)
        .then((agencyJobActionSettingGroups: any) => {
            if (agencyJobActionSettingGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingGroup fetch succeeded.',
                    data: agencyJobActionSettingGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroup fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobActionSettingGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingGroups()
        .updateAgencyJobActionSettingGroup(req)
        .then((agencyJobActionSettingGroups: any) => {
            if (agencyJobActionSettingGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingGroup update succeeded.',
                    data: agencyJobActionSettingGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroup update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyJobActionSettingGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingGroups()
        .createAgencyJobActionSettingGroup(req)
        .then((agencyJobActionSettingGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingGroup creation succeeded.',
                data: agencyJobActionSettingGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroup creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobActionSettingGroup = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyJobActionSettingGroup creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyJobActionSettingGroups()
        .patchAgencyJobActionSettingGroup(req)
        .then((agencyJobActionSettingGroups: any) => {
            if (agencyJobActionSettingGroups === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingGroup patch succeeded.',
                    data: agencyJobActionSettingGroups
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroup patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobActionSettingGroup = (req: any, res: any) => {
    return new AgencyJobActionSettingGroups()
        .deleteAgencyJobActionSettingGroup(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingGroup reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingGroup delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroup delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobActionSettingGroups = (req: any, res: any) => {
    return new AgencyJobActionSettingGroups()
        .getAgencyJobActionSettingGroups(req)
        .then((agencyJobActionSettingGroups: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingGroups fetch succeeded.',
                data: agencyJobActionSettingGroups
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingGroups fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
