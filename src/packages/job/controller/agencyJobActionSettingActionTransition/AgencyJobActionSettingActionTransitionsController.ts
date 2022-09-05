import { AgencyJobActionSettingActionTransitions } from '../../model/agencyJobActionSettingActionTransitions/agencyJobActionSettingActionTransitions';
import { ErrorHttpResponse } from '../../../../private_modules/error/errorHttpResponse.service';
export const createAgencyJobActionSettingActionTransition = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .createAgencyJobActionSettingActionTransition(req)
        .then((agencyJobActionSettingActionTransition: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingActionTransition creation succeeded.',
                data: agencyJobActionSettingActionTransition
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransition creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyJobActionSettingActionTransition = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .updateAgencyJobActionSettingActionTransition(req)
        .then((agencyJobActionSettingActionTransition: any) => {
            if (agencyJobActionSettingActionTransition === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingActionTransition reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingActionTransition update succeeded.',
                    data: agencyJobActionSettingActionTransition
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransition update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyJobActionSettingActionTransition = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .patchAgencyJobActionSettingActionTransition(req)
        .then((agencyJobActionSettingActionTransition: any) => {
            if (agencyJobActionSettingActionTransition === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingActionTransition reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingActionTransition patch succeeded.',
                    data: agencyJobActionSettingActionTransition
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransition patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyJobActionSettingActionTransitions = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .getAgencyJobActionSettingActionTransitions(req)
        .then((agencyJobActionSettingActionTransitions: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyJobActionSettingActionTransitions fetch succeeded.',
                data: agencyJobActionSettingActionTransitions
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransitions fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};

export const getAgencyJobActionSettingActionTransition = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .getAgencyJobActionSettingActionTransition(req)
        .then((agencyJobActionSettingActionTransition: any) => {
            if (agencyJobActionSettingActionTransition === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingActionTransition reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingActionTransition fetch succeeded.',
                    data: agencyJobActionSettingActionTransition
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransition fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyJobActionSettingActionTransition = (req: any, res: any) => {
    return new AgencyJobActionSettingActionTransitions()
        .deleteAgencyJobActionSettingActionTransition(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyJobActionSettingActionTransition reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyJobActionSettingActionTransition delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyJobActionSettingActionTransition delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
