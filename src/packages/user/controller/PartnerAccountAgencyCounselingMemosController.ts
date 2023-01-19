import { PartnerAccountAgencyCounselingMemos } from '../model/partnerAccountAgencyCounselingMemos';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountAgencyCounselingMemo = (req: any, res: any) => {
    return new PartnerAccountAgencyCounselingMemos()
        .getPartnerAccountAgencyCounselingMemo(req)
        .then((partnerAccountAgencyCounselingMemos: any) => {
            if (partnerAccountAgencyCounselingMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyCounselingMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyCounselingMemo fetch succeeded.',
                    data: partnerAccountAgencyCounselingMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountAgencyCounselingMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyCounselingMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyCounselingMemos()
        .updatePartnerAccountAgencyCounselingMemo(req)
        .then((partnerAccountAgencyCounselingMemos: any) => {
            if (partnerAccountAgencyCounselingMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyCounselingMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyCounselingMemo update succeeded.',
                    data: partnerAccountAgencyCounselingMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountAgencyCounselingMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyCounselingMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyCounselingMemos()
        .createPartnerAccountAgencyCounselingMemo(req)
        .then((partnerAccountAgencyCounselingMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyCounselingMemo creation succeeded.',
                data: partnerAccountAgencyCounselingMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountAgencyCounselingMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyCounselingMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyCounselingMemos()
        .patchPartnerAccountAgencyCounselingMemo(req)
        .then((partnerAccountAgencyCounselingMemos: any) => {
            if (partnerAccountAgencyCounselingMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyCounselingMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyCounselingMemo patch succeeded.',
                    data: partnerAccountAgencyCounselingMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountAgencyCounselingMemo = (req: any, res: any) => {
    return new PartnerAccountAgencyCounselingMemos()
        .deletePartnerAccountAgencyCounselingMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyCounselingMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyCounselingMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountAgencyCounselingMemos = (req: any, res: any) => {
    return new PartnerAccountAgencyCounselingMemos()
        .getPartnerAccountAgencyCounselingMemos(req)
        .then((partnerAccountAgencyCounselingMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyCounselingMemos fetch succeeded.',
                data: partnerAccountAgencyCounselingMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyCounselingMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
