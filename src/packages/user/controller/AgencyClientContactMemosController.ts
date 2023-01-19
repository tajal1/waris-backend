import { AgencyClientContactMemos } from '../model/agencyClientContactMemos';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getAgencyClientContactMemo = (req: any, res: any) => {
    return new AgencyClientContactMemos()
        .getAgencyClientContactMemo(req)
        .then((agencyClientContactMemos: any) => {
            if (agencyClientContactMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContactMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContactMemo fetch succeeded.',
                    data: agencyClientContactMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updateAgencyClientContactMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContactMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContactMemos()
        .updateAgencyClientContactMemo(req)
        .then((agencyClientContactMemos: any) => {
            if (agencyClientContactMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContactMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContactMemo update succeeded.',
                    data: agencyClientContactMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createAgencyClientContactMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContactMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContactMemos()
        .createAgencyClientContactMemo(req)
        .then((agencyClientContactMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientContactMemo creation succeeded.',
                data: agencyClientContactMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchAgencyClientContactMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'AgencyClientContactMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new AgencyClientContactMemos()
        .patchAgencyClientContactMemo(req)
        .then((agencyClientContactMemos: any) => {
            if (agencyClientContactMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContactMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContactMemo patch succeeded.',
                    data: agencyClientContactMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deleteAgencyClientContactMemo = (req: any, res: any) => {
    return new AgencyClientContactMemos()
        .deleteAgencyClientContactMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'AgencyClientContactMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'AgencyClientContactMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getAgencyClientContactMemos = (req: any, res: any) => {
    return new AgencyClientContactMemos()
        .getAgencyClientContactMemos(req)
        .then((agencyClientContactMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'AgencyClientContactMemos fetch succeeded.',
                data: agencyClientContactMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'AgencyClientContactMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
