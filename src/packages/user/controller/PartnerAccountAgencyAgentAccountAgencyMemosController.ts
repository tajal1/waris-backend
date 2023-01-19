import { PartnerAccountAgencyAgentAccountAgencyMemos } from '../model/partnerAccountAgencyAgentAccountAgencyMemos';
import { ErrorHttpResponse } from '../../../private_modules/error/errorHttpResponse.service';
export const getPartnerAccountAgencyAgentAccountAgencyMemo = (req: any, res: any) => {
    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .getPartnerAccountAgencyAgentAccountAgencyMemo(req)
        .then((partnerAccountAgencyAgentAccountAgencyMemos: any) => {
            if (partnerAccountAgencyAgentAccountAgencyMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo fetch succeeded.',
                    data: partnerAccountAgencyAgentAccountAgencyMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const updatePartnerAccountAgencyAgentAccountAgencyMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyAgentAccountAgencyMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .updatePartnerAccountAgencyAgentAccountAgencyMemo(req)
        .then((partnerAccountAgencyAgentAccountAgencyMemos: any) => {
            if (partnerAccountAgencyAgentAccountAgencyMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo update succeeded.',
                    data: partnerAccountAgencyAgentAccountAgencyMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo update failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const createPartnerAccountAgencyAgentAccountAgencyMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyAgentAccountAgencyMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .createPartnerAccountAgencyAgentAccountAgencyMemo(req)
        .then((partnerAccountAgencyAgentAccountAgencyMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo creation succeeded.',
                data: partnerAccountAgencyAgentAccountAgencyMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo creation failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const patchPartnerAccountAgencyAgentAccountAgencyMemo = (req: any, res: any) => {
    const validationResult: any = req.validationResult;
    if (validationResult?.length > 0) {
        return res.status(400).send({
            success: false,
            message: 'PartnerAccountAgencyAgentAccountAgencyMemo creation failed.',
            errors: new ErrorHttpResponse(validationResult).generate()
        });
    }

    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .patchPartnerAccountAgencyAgentAccountAgencyMemo(req)
        .then((partnerAccountAgencyAgentAccountAgencyMemos: any) => {
            if (partnerAccountAgencyAgentAccountAgencyMemos === null) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo patch succeeded.',
                    data: partnerAccountAgencyAgentAccountAgencyMemos
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo patch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const deletePartnerAccountAgencyAgentAccountAgencyMemo = (req: any, res: any) => {
    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .deletePartnerAccountAgencyAgentAccountAgencyMemo(req)
        .then((deleted: boolean) => {
            if (deleted == false) {
                res.status(404).send({
                    success: false,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo reference not found.'
                });
            } else {
                res.status(200).send({
                    success: true,
                    message: 'PartnerAccountAgencyAgentAccountAgencyMemo delete succeeded.'
                });
            }
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemo delete failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
export const getPartnerAccountAgencyAgentAccountAgencyMemos = (req: any, res: any) => {
    return new PartnerAccountAgencyAgentAccountAgencyMemos()
        .getPartnerAccountAgencyAgentAccountAgencyMemos(req)
        .then((partnerAccountAgencyAgentAccountAgencyMemos: any) => {
            res.status(200).send({
                success: true,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemos fetch succeeded.',
                data: partnerAccountAgencyAgentAccountAgencyMemos
            });
        })
        .catch((errors: any) => {
            res.status(400).send({
                success: false,
                message: 'PartnerAccountAgencyAgentAccountAgencyMemos fetch failed.',
                errors: new ErrorHttpResponse(errors).generate()
            });
        });
};
