import { AgencyCompanySettings } from '../../model/agencyCompanySettings/agencyCompanySettings';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';

export const createAgencyCompanySetting = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .createAgencyCompanySetting(req)
        .then((agencyCompanySetting: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyCompanySetting creation succeeded.',
                data: agencyCompanySetting
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySetting creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyCompanySetting = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .updateAgencyCompanySetting(req)
        .then((agencyCompanySetting: any) => {
            if (agencyCompanySetting === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyCompanySetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyCompanySetting update succeeded.',
                    data: agencyCompanySetting
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySetting update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyCompanySetting = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .patchAgencyCompanySetting(req)
        .then((agencyClientMemo: any) => {
            if (agencyClientMemo === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyCompanySetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyCompanySetting patch succeeded.',
                    data: agencyClientMemo
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySetting patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyCompanySettings = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .getAgencyCompanySettings(req)
        .then((agencyClientMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyCompanySettings fetch succeeded.',
                data: agencyClientMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySettings fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyCompanySetting = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .getAgencyCompanySetting(req)
        .then((agencyClientMemo: any) => {
            if (agencyClientMemo === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyCompanySetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyCompanySetting fetch succeeded.',
                    data: agencyClientMemo
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySetting fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyCompanySetting = (req: any, res: any) => {
    return new AgencyCompanySettings()
        .deleteAgencyCompanySetting(req)
        .then((deleted: any) => {
            if (!deleted) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyCompanySetting reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyCompanySetting delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyCompanySetting delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
