import { AgencyClientMemos } from '../model/agencyClientMemos';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyClientMemo = (req: any, res: any) => {
    return new AgencyClientMemos()
        .getAgencyClientMemo(req)
        .then((agencyClientMemos: any) => {
            if (agencyClientMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientMemo fetch succeeded.',
                    data: agencyClientMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyClientMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientMemos()
        .updateAgencyClientMemo(req)
        .then((agencyClientMemos: any) => {
            if (agencyClientMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientMemo update succeeded.',
                    data: agencyClientMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyClientMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientMemos()
        .createAgencyClientMemo(req)
        .then((agencyClientMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientMemo creation succeeded.',
                data: agencyClientMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyClientMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientMemos()
        .patchAgencyClientMemo(req)
        .then((agencyClientMemos: any) => {
            if (agencyClientMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientMemo patch succeeded.',
                    data: agencyClientMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyClientMemo = (req: any, res: any) => {
    return new AgencyClientMemos()
        .deleteAgencyClientMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyClientMemos = (req: any, res: any) => {
    return new AgencyClientMemos()
        .getAgencyClientMemos(req)
        .then((agencyClientMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientMemos fetch succeeded.',
                data: agencyClientMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
